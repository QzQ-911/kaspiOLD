import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { MarketplacePrice } from 'src/marketplace_price/entities/marketplace_price.entity';
import { Product } from 'src/products/entities/product.entity';
import { Repository } from 'typeorm';
import * as XLSX from 'xlsx';

@Injectable()
export class GetPricesService {
  constructor(
    @InjectRepository(MarketplacePrice)
    private readonly marketplacePriceRepo: Repository<MarketplacePrice>,
    @InjectRepository(Product)
    private readonly productsRepo: Repository<Product>,
  ) {}

  async readXLSX() {
    try {
      const products = await this.productsRepo.find({});

      // key = kaspiArticule, value = id продукта
      const productsMap = new Map(
        products
          .filter((p) => !!p.kaspiArticule) // отсекаем null / undefined / пустые
          .map((p) => [p.kaspiArticule.trim().toUpperCase(), p.id]),
      );

      const workbook = XLSX.readFile('./shablon 28.08.25.xls');
      const sheetName = workbook.SheetNames[0];
      const sheet = workbook.Sheets[sheetName];
      const rows = XLSX.utils.sheet_to_json(sheet);

      for (const row of rows) {
        const { SKU, price } = row as any;

        if (!SKU || !price) {
          console.warn('Нет данных. Пропущена строка:', row);
          continue;
        }

        const sku = SKU ? SKU.toString().trim().toUpperCase() : null;
        const editedPrice = parseFloat(price)
          ? Math.ceil(parseFloat(price))
          : 0;

        const productId = productsMap.get(sku);

        if (!productId) {
          console.warn(`Продукт с SKU=${sku} не найден в базе`);
          continue;
        }

        // Проверяем, есть ли запись в marketplace_price
        let marketplacePrice = await this.marketplacePriceRepo.findOne({
          where: { productId, marketPlaceId: 1 },
        });

        if (marketplacePrice) {
          // обновляем
          marketplacePrice.price = editedPrice;
          marketplacePrice.isVisible = true;
          await this.marketplacePriceRepo.save(marketplacePrice);
        } else {
          // создаём новую
          marketplacePrice = this.marketplacePriceRepo.create({
            productId,
            marketPlaceId: 1,
            price: editedPrice,
            isVisible: true,
            pageUrl: null,
          });
          await this.marketplacePriceRepo.save(marketplacePrice);
        }
      }

      console.log('Импорт цен завершён');
    } catch (error) {
      console.error('Ошибка при импорте цен:', error);
    }
  }
}
