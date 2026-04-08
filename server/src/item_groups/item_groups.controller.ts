import { Controller, Get, Post, Body, Patch, Param, Delete, HttpException, HttpStatus } from '@nestjs/common';
import { ItemGroupsService } from './item_groups.service';
import { CreateItemGroupDto } from './dto/create-item_group.dto';
import { UpdateItemGroupDto } from './dto/update-item_group.dto';

@Controller('item-groups')
export class ItemGroupsController {
  constructor(private readonly itemGroupsService: ItemGroupsService) {}

  @Post()
  create(@Body() createItemGroupDto: CreateItemGroupDto) {
    return this.itemGroupsService.create(createItemGroupDto);
  }

  @Get()
  findAll() {
    return this.itemGroupsService.findAll();
  }

  @Get(':id')
  async findOne(@Param('id') id: string) {
    const itemGroup = await this.itemGroupsService.findOne(+id);
    if (!itemGroup) {
      throw new HttpException("Storehouse not found", HttpStatus.NOT_FOUND);
    }
    return itemGroup;
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() updateItemGroupDto: UpdateItemGroupDto) {
    return this.itemGroupsService.update(+id, updateItemGroupDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.itemGroupsService.remove(+id);
  }
}
