import { Injectable } from '@nestjs/common';
import { CreateItemGroupDto } from './dto/create-item_group.dto';
import { UpdateItemGroupDto } from './dto/update-item_group.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { ItemGroup } from './entities/item_group.entity';
import { Repository } from 'typeorm';

@Injectable()
export class ItemGroupsService {
  constructor(
    @InjectRepository(ItemGroup)
    private readonly itemGroupsRepository: Repository<ItemGroup>,
  ) {}

  create(createItemGroupDto: CreateItemGroupDto): Promise<ItemGroup> {
    return this.itemGroupsRepository.save(createItemGroupDto);
  }

  async findAll(): Promise<ItemGroup[]> {
    return this.itemGroupsRepository.find({
      order: {
        name: 'ASC',
      },
    });
  }

  findOne(id: number): Promise<ItemGroup | null> {
    return this.itemGroupsRepository.findOneBy({ id });
  }

  update(id: number, updateItemGroupDto: UpdateItemGroupDto) {
    return `This action updates a #${id} itemGroup`;
  }

  remove(id: number): void {
    this.itemGroupsRepository.delete(id);
  }
}
