import { HttpException, HttpStatus, Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { MarketplacePrice } from './entities/marketplace_price.entity';
import { CreateMarketplacePriceDto } from './dto/create-marketplace_price.dto';
import { UpdateMarketplacePriceDto } from './dto/update-marketplace_price.dto';
import { Product } from 'src/products/entities/product.entity';
import { Marketplace } from 'src/marketplaces/entities/marketplace.entity';
import { UpdateMarketplaceNameDto } from './dto/update-marketplace_name.dto';

@Injectable()
export class MarketplacePriceService {
  constructor(
    @InjectRepository(MarketplacePrice)
    private readonly marketplacePriceRepository: Repository<MarketplacePrice>,
    @InjectRepository(Product)
    private readonly productRepository: Repository<Product>,
  ) {}

  async create(dto: CreateMarketplacePriceDto): Promise<MarketplacePrice> {
    const marketplacePrice = new MarketplacePrice();

    marketplacePrice.product = { id: dto.productId } as Product;
    marketplacePrice.marketplace = { id: dto.marketPlaceId } as Marketplace;
    marketplacePrice.price = dto.price;
    marketplacePrice.isVisible = dto.isVisible ?? true;
    marketplacePrice.pageUrl = dto.pageUrl ?? null;

    return await this.marketplacePriceRepository.save(marketplacePrice);
  }

  findAll(): Promise<MarketplacePrice[]> {
    return this.marketplacePriceRepository.find();
  }

  findOne(id: number): Promise<MarketplacePrice | null> {
    return this.marketplacePriceRepository.findOneBy({ id });
  }

  async remove(id: number): Promise<string | null> {
    await this.marketplacePriceRepository.delete({id});
    return `Price with id: ${id} is deleted`;
  }

  async updatePrice(
    productId: number,
    updateMarketplacePriceDto: UpdateMarketplacePriceDto,
  ) {
    let marketplacePrice = await this.marketplacePriceRepository.findOne({
      where: { product: { id: productId } },
      relations: ['product'],
    });

    if (!marketplacePrice) {
      // загружаем сам продукт
      const product = await this.productRepository.findOne({
        where: { id: productId },
      });

      if (!product) {
        throw new HttpException('Product not found', HttpStatus.NOT_FOUND);
      }

      // создаём новую запись цены
      marketplacePrice = this.marketplacePriceRepository.create({
        price: updateMarketplacePriceDto.price ?? undefined,
        product,
        marketplace: updateMarketplacePriceDto.marketPlaceId
          ? { id: updateMarketplacePriceDto.marketPlaceId } as Marketplace
          : undefined,
      });

      return await this.marketplacePriceRepository.save(marketplacePrice);
    }

    // если нашли — обновляем
    Object.assign(marketplacePrice, {
      price: updateMarketplacePriceDto.price,
      marketplace: updateMarketplacePriceDto.marketPlaceId
        ? { id: updateMarketplacePriceDto.marketPlaceId } as Marketplace
        : undefined,
    });

    return await this.marketplacePriceRepository.save(marketplacePrice);
  }

  async updateName(
    productId: number,
    updateMarketplaceNameDto: UpdateMarketplaceNameDto,
  ) {
    let marketplaceName = await this.marketplacePriceRepository.findOne({
      where: { product: { id: productId } },
      relations: ['product'],
    });

    if (!marketplaceName) {
      // загружаем сам продукт
      const product = await this.productRepository.findOne({
        where: { id: productId },
      });

      if (!product) {
        throw new HttpException('Product not found', HttpStatus.NOT_FOUND);
      }

      // создаём новую запись цены
      marketplaceName = this.marketplacePriceRepository.create({
        name: updateMarketplaceNameDto.name ?? undefined,
        product,
        marketplace: updateMarketplaceNameDto.marketPlaceId
          ? { id: updateMarketplaceNameDto.marketPlaceId } as Marketplace
          : undefined,
      });

      return await this.marketplacePriceRepository.save(marketplaceName);
    }

    // если нашли — обновляем
    Object.assign(marketplaceName, {
      name: updateMarketplaceNameDto.name,
      marketplace: updateMarketplaceNameDto.marketPlaceId
        ? { id: updateMarketplaceNameDto.marketPlaceId } as Marketplace
        : undefined,
    });

    return await this.marketplacePriceRepository.save(marketplaceName);
  }
}
