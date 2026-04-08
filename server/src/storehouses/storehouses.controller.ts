import { Controller, Get, Post, Body, Patch, Param, Delete, HttpException, HttpStatus } from '@nestjs/common';
import { StorehousesService } from './storehouses.service';
import { CreateStorehouseDto } from './dto/create-storehouse.dto';
import { UpdateStorehouseDto } from './dto/update-storehouse.dto';

@Controller('storehouses')
export class StorehousesController {
  constructor(private readonly storehousesService: StorehousesService) {}

  @Post()
  create(@Body() createStorehouseDto: CreateStorehouseDto) {
    return this.storehousesService.create(createStorehouseDto);
  }

  @Get()
  findAll() {
    return this.storehousesService.findAll();
  }

  @Get(':id')
  async findOne(@Param('id') id: string) {
    const storehouse = await this.storehousesService.findOne(+id);
    if (!storehouse) {
      throw new HttpException("Storehouse not found", HttpStatus.NOT_FOUND);
    }
    return storehouse;
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() updateStorehouseDto: UpdateStorehouseDto) {
    return this.storehousesService.update(+id, updateStorehouseDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.storehousesService.remove(+id);
  }
}
