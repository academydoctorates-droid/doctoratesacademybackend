import { Injectable } from '@nestjs/common';
import { CreateFaqDto } from './dto/create-faq.dto';
import { UpdateFaqDto } from './dto/update-faq.dto';
import { InjectModel } from '@nestjs/mongoose';
import { Faq } from './entities/faq.entity';
import { Model } from 'mongoose';

@Injectable()
export class FaqService {
  constructor(@InjectModel(Faq.name) private faqModel: Model<Faq>) {}

  async create(createFaqDto: CreateFaqDto) {
    const createdFaq = new this.faqModel(createFaqDto);
    return createdFaq.save();
  }

  async findAll(): Promise<Faq[]> {
    return this.faqModel.find().exec();
  }

  async findOne(id: string): Promise<Faq> {
    return await this.faqModel.findById(id);
  }

  async update(id: string, updateFaqDto: CreateFaqDto) {
    return await this.faqModel.findByIdAndUpdate(id, updateFaqDto, {
      new: true,
    });
  }

  async remove(id: string) {
    return await this.faqModel.findByIdAndDelete(id);
  }
}
