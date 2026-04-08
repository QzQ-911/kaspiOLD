import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { writeFile } from 'fs/promises';
import { MarketplacePrice } from 'src/marketplace_price/entities/marketplace_price.entity';
import { ProductStore } from 'src/product_store/entities/product_store.entity';
import { Product } from 'src/products/entities/product.entity';
import { Repository } from 'typeorm';
import { create } from 'xmlbuilder2';

@Injectable()
export class XmlExportService {
  constructor(
    @InjectRepository(ProductStore)
    private readonly productStoreRepo: Repository<ProductStore>,

    @InjectRepository(Product)
    private readonly productRepo: Repository<Product>,

    @InjectRepository(MarketplacePrice)
    private readonly marketplacePrice: Repository<MarketplacePrice>,
  ) {}

  async exportToXml(filePath = './public/kaspi_catalog.xml') {
    try {
      const productStores = await this.productStoreRepo.find({
        relations: [
          'product',
          'storehouse',
          'product.marketplacePrices',
          'product.marketplacePrices.marketplace',
        ],
      });

      // сгруппируем productStores по productId
      const productMap = new Map<number, typeof productStores>();

      for (const ps of productStores) {
        if (!productMap.has(ps.productId)) {
          productMap.set(ps.productId, []);
        }
        productMap.get(ps.productId)!.push(ps);
      }

      const now = new Date().toISOString().slice(0, 19).replace('T', ' ');

      const doc = create({ version: '1.0', encoding: 'UTF-8' })
        .ele('kaspi_catalog', {
          xmlns: 'kaspiShopping',
          'xmlns:xsi': 'http://www.w3.org/2001/XMLSchema-instance',
          'xsi:schemaLocation': 'http://kaspi.kz/kaspishopping.xsd',
          date: now,
        })
        .ele('company')
        .txt('30373151')
        .up()
        .ele('merchantid')
        .txt('30373151')
        .up()
        .ele('offers');

      for (const [productId, stores] of productMap.entries()) {
        const product = stores[0].product; // все ps ссылаются на один и тот же продукт

        if (!product?.kaspiArticule || !product.marketplacePrices?.length)
          continue;

        // ищем запись по Бакорде (storeId = 1)
        const bakorda = stores.find((ps) => ps.storeId === 1 || ps.storeId === 4);
        let isAvailable = 'no';
        if (bakorda && bakorda.amount > 0) {
          isAvailable = 'yes';
        }

        const offer = doc.ele('offer', { sku: product.kaspiArticule });
        const kaspiStoreId = '30373151_PP1';

        offer.ele('model').txt('Модель').up();
        offer.ele('brand').up();

        offer
          .ele('availabilities')
          .ele('availability', {
            available: isAvailable,
            storeId: kaspiStoreId,
            preOrder: 0,
          })
          .up()
          .up();

        const prices = offer.ele('cityprices');
        for (const mp of product.marketplacePrices) {
          if (!mp.isVisible || !mp.price) continue;

          prices
            .ele('cityprice', { cityId: '750000000' })
            .txt(mp.price.toString())
            .up();
        }
      }

      const xml = doc.end({ prettyPrint: true });
      await writeFile(filePath, xml, 'utf8');

      console.log('XML файл успешно экспортирован');
      return 'Kaspi XML file exported successfully';
    } catch (error) {
      console.log('Error exporting file: ', error);
      throw error;
    }
  }
}
