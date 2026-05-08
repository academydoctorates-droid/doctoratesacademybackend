import { Test, TestingModule } from '@nestjs/testing';
import { WddService } from './wdd.service';

describe('WddService', () => {
  let service: WddService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [WddService],
    }).compile();

    service = module.get<WddService>(WddService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
