import { Injectable } from '@nestjs/common';
import { CreateTestimonialDto } from './dto/create-testimonial.dto';
import { UpdateTestimonialDto } from './dto/update-testimonial.dto';
import { InjectModel } from '@nestjs/mongoose';
import { Testimonial } from './entities/testimonial.entity';
import { Model } from 'mongoose';

@Injectable()
export class TestimonialService {
  constructor(
    @InjectModel(Testimonial.name) private testimonialModel: Model<Testimonial>,
  ) {}

  async create(createTestimonialDto: CreateTestimonialDto) {
    // console.log('createdTestimonial-->', createTestimonialDto);
    // return 'testimonial create api';
    const createdTestimonial = new this.testimonialModel(createTestimonialDto);
    return createdTestimonial.save();
  }

  async findAll() {
    return this.testimonialModel.find();
  }

  async findOne(id: string) {
    return await this.testimonialModel.findById(id);
  }

  async update(id: string, updateTestimonialDto: CreateTestimonialDto) {
    return await this.testimonialModel.findByIdAndUpdate(
      id,
      updateTestimonialDto,
    );
  }

  async remove(id: string) {
    return await this.testimonialModel.findByIdAndDelete(id);
  }
}
