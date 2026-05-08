import { Test, TestingModule } from '@nestjs/testing';
import { EventFormController } from './event-form.controller';
import { EventFormService } from './event-form.service';

describe('EventFormController', () => {
  let controller: EventFormController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [EventFormController],
      providers: [EventFormService],
    }).compile();

    controller = module.get<EventFormController>(EventFormController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
