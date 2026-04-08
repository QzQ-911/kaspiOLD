import { Injectable } from '@nestjs/common';
import { CreateStorehouseDto } from './dto/create-storehouse.dto';
import { UpdateStorehouseDto } from './dto/update-storehouse.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { Storehouse } from './entities/storehouse.entity';
import { Repository } from 'typeorm';

@Injectable()
export class StorehousesService {
  constructor(
    @InjectRepository(Storehouse)
    private readonly storehouseRepository: Repository<Storehouse>,
  ) {}

  create(createStorehouseDto: CreateStorehouseDto): Promise<Storehouse> {
    return this.storehouseRepository.save(createStorehouseDto);
  }

  findAll(): Promise<Storehouse[]> {
    return this.storehouseRepository.find();
  }

  findOne(id: number): Promise<Storehouse | null> {
    return this.storehouseRepository.findOneBy({id});
  }

  update(id: number, updateStorehouseDto: UpdateStorehouseDto) {
    return `This action updates a #${id} itemGroup`;
  }

  remove(id: number): void {
    this.storehouseRepository.delete(id);
  }
}
