import { Injectable } from '@nestjs/common';
import { CreateEventFormDto } from './dto/create-event-form.dto';
import { UpdateEventFormDto } from './dto/update-event-form.dto';
import { EventForm } from './entities/event-form.entity';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';

@Injectable()
export class EventFormService {
  constructor(
    @InjectModel(EventForm.name)
    private readonly eventFormModel: Model<EventForm>,
  ) {}

  async create(createEventFormDto: CreateEventFormDto) {
    const createdEventForm = new this.eventFormModel(createEventFormDto);
    return createdEventForm.save();
  }

  async findAll() {
    return this.eventFormModel.find().exec();
  }

  async findOne(id: string) {
    return this.eventFormModel.findById(id).exec();
  }

  async findByEventId(eventId: string) {
    return this.eventFormModel.find({ eventId }).exec();
  }

  async update(id: string, updateEventFormDto: UpdateEventFormDto) {
    return this.eventFormModel
      .findByIdAndUpdate(id, updateEventFormDto, { new: true })
      .exec();
  }

  async remove(id: string) {
    return this.eventFormModel.findByIdAndDelete(id).exec();
  }
}
