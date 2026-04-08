import { Controller, Get, Post, Body, Patch, Param, Delete, HttpException, HttpStatus } from '@nestjs/common';
import { ProductStoreService } from './product_store.service';
import { CreateProductStoreDto } from './dto/create-product_store.dto';
import { UpdateProductStoreDto } from './dto/update-product_store.dto';

@Controller('product-store')
export class ProductStoreController {
  constructor(private readonly productStoreService: ProductStoreService) {}

  @Post()
  create(@Body() createProductStoreDto: CreateProductStoreDto) {
    return this.productStoreService.create(createProductStoreDto);
  }

  @Get()
  findAll() {
    return this.productStoreService.findAll();
  }

  @Get(':id')
  async findOne(@Param('id') id: string) {
    const productStore = await this.productStoreService.findOne(+id);
    if (!productStore) {
      throw new HttpException("Storehouse not found", HttpStatus.NOT_FOUND);
    }
    return productStore;
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() updateProductStoreDto: UpdateProductStoreDto) {
    return this.productStoreService.update(+id, updateProductStoreDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.productStoreService.remove(+id);
  }
}
