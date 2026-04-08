import { Module } from '@nestjs/common';
import { ProductsService } from './products.service';
import { ProductsController } from './products.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Product } from './entities/product.entity';
import { MarketplacePrice } from 'src/marketplace_price/entities/marketplace_price.entity';
import { ItemGroup } from 'src/item_groups/entities/item_group.entity';
import { ProductStore } from 'src/product_store/entities/product_store.entity';

@Module({
  imports: [TypeOrmModule.forFeature([Product, MarketplacePrice, ProductStore, ItemGroup])],
  controllers: [ProductsController],
  providers: [ProductsService],
})
export class ProductsModule {}
