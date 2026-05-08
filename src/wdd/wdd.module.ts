import { Module } from '@nestjs/common';
import { WddService } from './wdd.service';
import { WddController } from './wdd.controller';

@Module({
  controllers: [WddController],
  providers: [WddService],
})
export class WddModule {}
