import { Injectable } from '@nestjs/common';
import { CreateProductStoreDto } from './dto/create-product_store.dto';
import { UpdateProductStoreDto } from './dto/update-product_store.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { ProductStore } from './entities/product_store.entity';
import { Repository } from 'typeorm';
import { Product } from 'src/products/entities/product.entity';
import { Storehouse } from 'src/storehouses/entities/storehouse.entity';

@Injectable()
export class ProductStoreService {
  constructor(
    @InjectRepository(ProductStore)
    private readonly productStoreRepository: Repository<ProductStore>,
  ) {}

  async create(dto: CreateProductStoreDto): Promise<ProductStore> {
    const productStore = new ProductStore();

    productStore.product = {id: dto.productId} as Product;
    productStore.storehouse = { id: dto.storeId } as Storehouse;
        productStore.amount = dto.amount;
        return await this.productStoreRepository.save(productStore);
  }

  findAll(): Promise<ProductStore[]> {
    return this.productStoreRepository.find();
  }

  findOne(id: number): Promise<ProductStore | null> {
    return this.productStoreRepository.findOneBy({id});
  }

  update(id: number, updateProductStoreDto: UpdateProductStoreDto) {
    return `This action updates a #${id} itemGroup`;
  }

  remove(id: number): void {
    this.productStoreRepository.delete(id);
  }
}
