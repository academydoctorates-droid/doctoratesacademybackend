import { Injectable } from '@nestjs/common';
import { CreateActivityDto } from './dto/create-activity.dto';
import { UpdateActivityDto } from './dto/update-activity.dto';
import { InjectModel } from '@nestjs/mongoose';
import { Activity } from './entities/activity.entity';
import { Model } from 'mongoose';

@Injectable()
export class ActivitiesService {
  constructor(
    @InjectModel(Activity.name) private ActivityModel: Model<Activity>,
  ) {}

  create(createActivityDto: CreateActivityDto) {
    return this.ActivityModel.create(createActivityDto);
  }

  findAll() {
    return this.ActivityModel.find({});
  }

  findOne(id: string) {
    return this.ActivityModel.findById(id);
  }

  update(id: string, updateActivityDto: UpdateActivityDto) {
    return this.ActivityModel.findByIdAndUpdate(id, updateActivityDto);
  }

  remove(id: string) {
    return this.ActivityModel.findByIdAndDelete(id);
  }
}
