import { Controller, Get, Post, Body, Patch, Param, Delete, HttpException, HttpStatus } from '@nestjs/common';
import { MarketplacePriceService } from './marketplace_price.service';
import { CreateMarketplacePriceDto } from './dto/create-marketplace_price.dto';
import { UpdateMarketplacePriceDto } from './dto/update-marketplace_price.dto';
import { UpdateMarketplaceNameDto } from './dto/update-marketplace_name.dto';

@Controller('marketplace-price')
export class MarketplacePriceController {
  constructor(private readonly marketplacePriceService: MarketplacePriceService) {}

  @Post()
  create(@Body() createMarketplacePriceDto: CreateMarketplacePriceDto) {
    return this.marketplacePriceService.create(createMarketplacePriceDto);
  }

  @Get()
  findAll() {
    return this.marketplacePriceService.findAll();
  }

  @Get(':id')
  async findOne(@Param('id') id: string) {
    const marketplacePrice = await this.marketplacePriceService.findOne(+id);
    if (!marketplacePrice) {
      throw new HttpException("Price not found", HttpStatus.NOT_FOUND);
    }
    return marketplacePrice;
  }

  @Patch('price_by-product/:productId')
  async updatePrice(@Param('productId') productId: string, @Body() updateMarketplacePriceDto: UpdateMarketplacePriceDto) {
    return this.marketplacePriceService.updatePrice(+productId, updateMarketplacePriceDto);
  }

  @Patch('name_by-product/:productId')
  async updateName(@Param('productId') productId: string, @Body() updateMarketplaceNameDto: UpdateMarketplaceNameDto) {
    return this.marketplacePriceService.updateName(+productId, updateMarketplaceNameDto);
  }

  @Delete(':id')
  async remove(@Param('id') id: string) {
    const price = await this.marketplacePriceService.findOne(+id);
    if (!price) {
      throw new HttpException("Price to delete not found", HttpStatus.NOT_FOUND);
    }
    return this.marketplacePriceService.remove(+id);
  }
}
