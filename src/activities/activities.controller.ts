import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  UseInterceptors,
  UploadedFiles,
} from '@nestjs/common';
import { ActivitiesService } from './activities.service';
import { CreateActivityDto } from './dto/create-activity.dto';
import { UpdateActivityDto } from './dto/update-activity.dto';
import { FilesInterceptor } from '@nestjs/platform-express';

@Controller('activities')
export class ActivitiesController {
  constructor(private readonly activitiesService: ActivitiesService) {}

  @Post('upload')
  @UseInterceptors(FilesInterceptor('images'))
  uploadFile(
    @UploadedFiles() files: Array<Express.Multer.File>,
    @Body() createActivityDto: CreateActivityDto,
  ) {
    console.log('files-->', files);
    if (files.length > 0) {
      createActivityDto.images = [];
      files.forEach((file) => {
        createActivityDto.images.push({
          originalname: file.originalname,
          filename: file.filename,
          path: file.path,
        });
      });
    }

    console.log(createActivityDto);

    return this.activitiesService.create(createActivityDto);
  }

  @Get()
  findAll() {
    return this.activitiesService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.activitiesService.findOne(id);
  }

  @Patch(':id')
  @UseInterceptors(FilesInterceptor('images'))
  update(
    @Param('id') id: string,
    @UploadedFiles() files: Array<Express.Multer.File>,
    @Body() updateActivityDto: UpdateActivityDto,
  ) {
    if (files.length > 0) {
      updateActivityDto.images = [];
      files.forEach((file) => {
        updateActivityDto.images.push({
          originalname: file.originalname,
          filename: file.filename,
          path: file.path,
        });
      });
    }
    updateActivityDto;
    return this.activitiesService.update(id, updateActivityDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.activitiesService.remove(id);
  }
}
