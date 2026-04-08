import { Injectable } from '@nestjs/common';
import { CreateMarketplaceDto } from './dto/create-marketplace.dto';
import { UpdateMarketplaceDto } from './dto/update-marketplace.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { Marketplace } from './entities/marketplace.entity';
import { Repository } from 'typeorm';

@Injectable()
export class MarketplacesService {
  constructor(
    @InjectRepository(Marketplace)
    private readonly marketplaceRepository: Repository<Marketplace>,
  ) {}

  create(createMarketplacePriceDto: CreateMarketplaceDto): Promise<Marketplace> {
    return this.marketplaceRepository.save(createMarketplacePriceDto);
  }

  findAll(): Promise<Marketplace[]> {
    return this.marketplaceRepository.find();
  }

  findOne(id: number): Promise<Marketplace | null> {
    return this.marketplaceRepository.findOneBy({id});
  }

  update(id: number, updateMarketplaceDto: UpdateMarketplaceDto) {
    return `This action updates a #${id} itemGroup`;
  }

  remove(id: number): void {
    this.marketplaceRepository.delete(id);
  }
}
