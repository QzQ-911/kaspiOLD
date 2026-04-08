import { Injectable, Logger } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import * as fs from 'fs';
import { IProduct, IXml } from 'src/interfaces/Interfaces';
import { ItemGroup } from 'src/item_groups/entities/item_group.entity';
import { ProductStore } from 'src/product_store/entities/product_store.entity';
import { Product } from 'src/products/entities/product.entity';
import { Storehouse } from 'src/storehouses/entities/storehouse.entity';
import { In, Repository } from 'typeorm';
import { parseStringPromise } from 'xml2js';

@Injectable()
export class XmlImportService {
  constructor(
    @InjectRepository(Storehouse)
    private readonly storehouseRepository: Repository<Storehouse>,

    @InjectRepository(ItemGroup)
    private readonly itemGroupRepository: Repository<ItemGroup>,

    @InjectRepository(Product)
    private readonly productRepository: Repository<Product>,

    @InjectRepository(ProductStore)
    private readonly productStoreRepository: Repository<ProductStore>,
  ) {}

  private readonly logger = new Logger(XmlImportService.name);

  async parseXmlFile(filePath: string) {
    try {
      const xmlContent = fs.readFileSync(filePath, 'utf-8');

      const rawResult: IXml = await parseStringPromise(xmlContent, {
        explicitArray: false,
        mergeAttrs: true,
        trim: true,
      });

      const parsedResult = this.aggregateStock(
        this.toArray(rawResult.Остатки.Товар),
      );

      await this.refreshGroupsStores(parsedResult);
      await this.refreshProducts(parsedResult);
      await this.refreshAmountRecords(parsedResult);

      const store = await this.storehouseRepository.find();
      const item = await this.itemGroupRepository.find();

      this.logger.log('XML успешно прочитан и разобран');

      return 'XML успешно прочитан и разобран';
    } catch (error) {
      this.logger.error('Ошибка при чтении XML файла', error);
      throw error;
    }
  }

  async refreshGroupsStores(parsedResult: IProduct[]) {
    const uniqueStores = [
      ...new Set(parsedResult.map((p) => p.Склад || 'Без склада')),
    ];
    const uniqueGroups = [...new Set(parsedResult.map((p) => p.Группа))];

    const [existingStores, existingItemGroups] = await Promise.all([
      this.storehouseRepository.find({ select: ['name'] }),
      this.itemGroupRepository.find({ select: ['name'] }),
    ]);
    const storehouseNamesInDb = new Set(existingStores.map((s) => s.name));
    const itemGroupNamesInDb = new Set(existingItemGroups.map((g) => g.name));

    const newStores = uniqueStores.filter(
      (name) => !storehouseNamesInDb.has(name),
    );
    const newGroups = uniqueGroups.filter(
      (name) => !itemGroupNamesInDb.has(name),
    );

    await Promise.all([
      this.storehouseRepository.save(newStores.map((name) => ({ name }))),
      this.itemGroupRepository.save(newGroups.map((name) => ({ name }))),
    ]);
  }

  async refreshProducts(parsedResult: IProduct[]) {
    // уникализируем по Коду
    const uniqueProducts = [
      ...new Map(parsedResult.map((p) => [p.Код, p])).values(),
    ];

    // существующие товары
    const existingProducts = await this.productRepository.find({
      relations: ['itemGroup', 'marketplacePrices'],
    });

    const existingMap = new Map(existingProducts.map((p) => [p.externalId, p]));
    const xmlIdsSet = new Set(uniqueProducts.map((p) => p.Код));

    // группы
    const groupNames = [...new Set(uniqueProducts.map((p) => p.Группа))];
    const groups = await this.itemGroupRepository.findBy({
      name: In(groupNames),
    });
    const groupMap = new Map(groups.map((g) => [g.name, g]));

    // добавляем новые товары
    for (const prod of uniqueProducts) {
      if (!existingMap.has(prod.Код)) {
        const targetGroup = groupMap.get(prod.Группа);
        if (!targetGroup) {
          this.logger.warn(
            `Группа "${prod.Группа}" не найдена для товара ${prod.Код}`,
          );
          continue;
        }

        await this.productRepository.save({
          externalId: prod.Код,
          articule: prod.Артикул,
          naming: prod.Номенклатура,
          itemGroup: targetGroup,
        });

        this.logger.log(
          `Добавлен новый товар: ${prod.Код} (${prod.Номенклатура})`,
        );
      }
    }

    // обновляем существующие товары
    for (const existing of existingProducts) {
      const xmlProd = parsedResult.find((p) => p.Код === existing.externalId);
      if (!xmlProd) continue;

      let changed = false;

      // если изменились свойства — обновляем
      if (existing.articule !== xmlProd.Артикул) {
        existing.articule = xmlProd.Артикул;
        changed = true;
      }
      if (existing.naming !== xmlProd.Номенклатура) {
        existing.naming = xmlProd.Номенклатура;
        changed = true;
      }

      const targetGroup = groupMap.get(xmlProd.Группа);
      if (
        targetGroup &&
        (!existing.itemGroup || existing.itemGroup.id !== targetGroup.id)
      ) {
        existing.itemGroup = targetGroup;
        changed = true;
      }

      if (changed) {
        await this.productRepository.save(existing);
        this.logger.log(`Обновлён товар: ${xmlProd.Код}`);
      }
    }

    // удаляем те, которых нет в XML (и у которых нет цен)
    const idsToDelete = existingProducts
      .filter(
        (p) => !xmlIdsSet.has(p.externalId) && !p.marketplacePrices?.length,
      )
      .map((p) => p.id);

    if (idsToDelete.length > 0) {
      await this.productRepository.manager.transaction(async (manager) => {
        await manager.delete(ProductStore, { productId: In(idsToDelete) });
        await manager.delete(Product, { id: In(idsToDelete) });
      });

      this.logger.log(`Удалено ${idsToDelete.length} товаров`);
    }
  }

  async refreshAmountRecords(parsedResult: IProduct[]) {
    const products = await this.productRepository.find();
    const stores = await this.storehouseRepository.find();

    const productMap = new Map(products.map((p) => [p.externalId, p.id]));
    const storeMap = new Map(stores.map((s) => [s.name, s.id]));

    const upsertData = parsedResult
      .map((item) => {
        const productId = productMap.get(item.Код);
        const storeId = storeMap.get(item.Склад || 'Без склада');

        if (!productId || !storeId) {
          this.logger.warn(
            `Пропущен товар: ${item.Код} - ${item.Номенклатура} - ${item.Склад}`,
          );
          return null;
        }

        return {
          productId,
          storeId,
          amount: parseFloat(item.Остаток) || 0,
        };
      })
      .filter(
        (x): x is { productId: number; storeId: number; amount: number } =>
          x !== null,
      );

    if (upsertData.length > 0) {
      // Удаляем старые записи по всем этим продуктам
      const productIds = [...new Set(upsertData.map((x) => x.productId))];
      await this.productStoreRepository.delete({ productId: In(productIds) });

      // Вставляем актуальные данные
      await this.productStoreRepository.save(upsertData);
    }

    return this.productStoreRepository.find();
  }
  private toArray<T>(data: T | T[]): T[] {
    if (!data) return [];
    return Array.isArray(data) ? data : [data];
  }

  aggregateStock(rawResult: IProduct[]): IProduct[] {
    const stockMap = new Map<string, IProduct>();

    for (const item of rawResult) {
      const key = `${item.Код}||${item.Склад}`;

      if (stockMap.has(key)) {
        const existing = stockMap.get(key)!;
        existing.Остаток = (
          (parseFloat(existing.Остаток) || 0) + (parseFloat(item.Остаток) || 0)
        ).toString();
      } else {
        stockMap.set(key, { ...item });
      }
    }

    return Array.from(stockMap.values());
  }
}
