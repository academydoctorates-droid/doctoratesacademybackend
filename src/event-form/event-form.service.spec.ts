import { Test, TestingModule } from '@nestjs/testing';
import { EventFormService } from './event-form.service';

describe('EventFormService', () => {
  let service: EventFormService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [EventFormService],
    }).compile();

    service = module.get<EventFormService>(EventFormService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
