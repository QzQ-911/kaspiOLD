import { Test, TestingModule } from '@nestjs/testing';
import { MarketplacePriceController } from './marketplace_price.controller';
import { MarketplacePriceService } from './marketplace_price.service';

describe('MarketplacePriceController', () => {
  let controller: MarketplacePriceController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [MarketplacePriceController],
      providers: [MarketplacePriceService],
    }).compile();

    controller = module.get<MarketplacePriceController>(MarketplacePriceController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
