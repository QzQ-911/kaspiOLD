import { Test, TestingModule } from '@nestjs/testing';
import { StorehousesController } from './storehouses.controller';
import { StorehousesService } from './storehouses.service';

describe('StorehousesController', () => {
  let controller: StorehousesController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [StorehousesController],
      providers: [StorehousesService],
    }).compile();

    controller = module.get<StorehousesController>(StorehousesController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
