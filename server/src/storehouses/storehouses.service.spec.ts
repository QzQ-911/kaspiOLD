import { Test, TestingModule } from '@nestjs/testing';
import { StorehousesService } from './storehouses.service';

describe('StorehousesService', () => {
  let service: StorehousesService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [StorehousesService],
    }).compile();

    service = module.get<StorehousesService>(StorehousesService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
