import { Module } from '@nestjs/common';
import { MarketplacesService } from './marketplaces.service';
import { MarketplacesController } from './marketplaces.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Marketplace } from './entities/marketplace.entity';
import { MarketplacePrice } from 'src/marketplace_price/entities/marketplace_price.entity';

@Module({
  imports: [TypeOrmModule.forFeature([Marketplace, MarketplacePrice])],
  controllers: [MarketplacesController],
  providers: [MarketplacesService],
})
export class MarketplacesModule {}
