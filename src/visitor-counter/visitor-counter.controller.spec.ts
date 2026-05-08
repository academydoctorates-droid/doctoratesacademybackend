// visitor.controller.ts

import { Controller, Get } from '@nestjs/common';
import { VisitorService } from './visitor-counter.service';

@Controller('visitors')
export class VisitorController {
  constructor(private readonly visitorService: VisitorService) {}

  @Get()
  async getCount(): Promise<number> {
    await this.visitorService.incrementVisitorCount(); // Increment the counter
    return await this.visitorService.getVisitorCount(); // Get the updated count
  }
}