import { Controller, Get, Post } from '@nestjs/common';
import { VisitorService } from './visitor-counter.service';

@Controller('visitor')
export class VisitorController {
  constructor(private readonly visitorService: VisitorService) {}

  @Post('increment')
  incrementCount(): Promise<{ count: number }> {
    return this.visitorService.incrementCount();
  }

  @Get('count')
  getCount(): Promise<{ count: number }> {
    return this.visitorService.getCount();
  }
}
