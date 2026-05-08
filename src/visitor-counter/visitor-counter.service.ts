import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { VisitorCounter } from './entities/visitor-counter.entity';

@Injectable()
export class VisitorService {
  constructor(
    @InjectModel(VisitorCounter.name)
    private readonly visitorModel: Model<VisitorCounter>,
  ) {}

  async incrementCount(): Promise<{ count: number }> {
    const counter = await this.visitorModel.findOne();

    if (counter) {
      counter.count += 1;
      await counter.save();
    } else {
      const newCounter = new this.visitorModel({ count: 1 });
      await newCounter.save();
    }

    return { count: (counter || (await this.visitorModel.findOne())).count };
  }

  async getCount(): Promise<{ count: number }> {
    const counter = await this.visitorModel.findOne();
    if (!counter) {
      throw new NotFoundException('Visitor count not found');
    }
    return { count: counter.count };
  }
}
