import { Test, TestingModule } from '@nestjs/testing';
import { VisitorCounterService } from './visitor-counter.service';

describe('VisitorCounterService', () => {
  let service: VisitorCounterService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [VisitorCounterService],
    }).compile();

    service = module.get<VisitorCounterService>(VisitorCounterService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
