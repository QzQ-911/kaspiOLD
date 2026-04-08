import { Test, TestingModule } from '@nestjs/testing';
import { MarketplacePriceService } from './marketplace_price.service';

describe('MarketplacePriceService', () => {
  let service: MarketplacePriceService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [MarketplacePriceService],
    }).compile();

    service = module.get<MarketplacePriceService>(MarketplacePriceService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
