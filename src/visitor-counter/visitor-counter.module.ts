// src/visitor/visitor.module.ts
import { Module } from '@nestjs/common';
// import { VisitorController } from './visitor.controller';
import { VisitorController } from './visitor-counter.controller';
// import { VisitorService } from './visitor.service';
import { VisitorService } from './visitor-counter.service';

import { MongooseModule } from '@nestjs/mongoose';
import {
  VisitorCounter,
  VisitorCountSchema,
} from './entities/visitor-counter.entity';

@Module({
  imports: [
    MongooseModule.forFeature([
      { name: VisitorCounter.name, schema: VisitorCountSchema },
    ]),
  ],
  controllers: [VisitorController],
  providers: [VisitorService],
})
export class VisitorModule {}
