import { Module } from '@nestjs/common';
import { StorehousesService } from './storehouses.service';
import { StorehousesController } from './storehouses.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Storehouse } from './entities/storehouse.entity';
import { ProductStore } from 'src/product_store/entities/product_store.entity';

@Module({
  imports: [TypeOrmModule.forFeature([Storehouse, ProductStore])],
  controllers: [StorehousesController],
  providers: [StorehousesService],
})
export class StorehousesModule {}
