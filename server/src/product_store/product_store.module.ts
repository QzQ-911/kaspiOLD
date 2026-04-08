import { Module } from '@nestjs/common';
import { ProductStoreService } from './product_store.service';
import { ProductStoreController } from './product_store.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ProductStore } from './entities/product_store.entity';
import { Product } from 'src/products/entities/product.entity';
import { Storehouse } from 'src/storehouses/entities/storehouse.entity';

@Module({
  imports: [TypeOrmModule.forFeature([ProductStore, Product, Storehouse])],
  controllers: [ProductStoreController],
  providers: [ProductStoreService],
})
export class ProductStoreModule {}
