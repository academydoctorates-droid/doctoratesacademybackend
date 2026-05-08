import { Test, TestingModule } from '@nestjs/testing';
import { WddController } from './wdd.controller';
import { WddService } from './wdd.service';

describe('WddController', () => {
  let controller: WddController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [WddController],
      providers: [WddService],
    }).compile();

    controller = module.get<WddController>(WddController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
