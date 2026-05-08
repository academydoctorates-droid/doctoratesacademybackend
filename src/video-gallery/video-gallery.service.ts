import { Injectable } from '@nestjs/common';
import { CreateVideoGalleryDto } from './dto/create-video-gallery.dto';
import { UpdateVideoGalleryDto } from './dto/update-video-gallery.dto';
import { InjectModel } from '@nestjs/mongoose';
import { VideoGallery } from './entities/video-gallery.entity';
import { Model } from 'mongoose';

@Injectable()
export class VideoGalleryService {
  constructor(
    @InjectModel(VideoGallery.name)
    private videoGalleryModel: Model<VideoGallery>,
  ) {}
  create(createVideoGalleryDto: CreateVideoGalleryDto) {
    return this.videoGalleryModel.create(createVideoGalleryDto);
  }

  findAll() {
    return this.videoGalleryModel.find({});
  }

  async findOne(id: string) {
    return await this.videoGalleryModel.findById(id);
  }

  async update(id: string, updateVideoGalleryDto: UpdateVideoGalleryDto) {
    return await this.videoGalleryModel.findByIdAndUpdate(
      id,
      updateVideoGalleryDto,
    );
  }

  async remove(id: string) {
    return await this.videoGalleryModel.findByIdAndDelete(id);
  }
}
