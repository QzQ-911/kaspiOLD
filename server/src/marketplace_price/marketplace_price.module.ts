import { Module } from '@nestjs/common';
import { MarketplacePriceService } from './marketplace_price.service';
import { MarketplacePriceController } from './marketplace_price.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { MarketplacePrice } from './entities/marketplace_price.entity';
import { Product } from 'src/products/entities/product.entity';
import { Marketplace } from 'src/marketplaces/entities/marketplace.entity';

@Module({
  imports: [TypeOrmModule.forFeature([MarketplacePrice, Product, Marketplace])],
  controllers: [MarketplacePriceController],
  providers: [MarketplacePriceService],
})
export class MarketplacePriceModule {}
