import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  UseInterceptors,
  UploadedFile,
  UseGuards,
} from '@nestjs/common';
import { TestimonialService } from './testimonial.service';
import { CreateTestimonialDto } from './dto/create-testimonial.dto';
import { UpdateTestimonialDto } from './dto/update-testimonial.dto';
import { FileInterceptor } from '@nestjs/platform-express';
import { AuthGuard } from '@nestjs/passport';

@Controller('testimonial')
export class TestimonialController {
  constructor(private readonly testimonialService: TestimonialService) {}

  @Post('upload')
  @UseInterceptors(FileInterceptor('image'))
  async uploadImage(
    @UploadedFile() file: Express.Multer.File,
    @Body() createTestimonialDto: CreateTestimonialDto,
  ) {
    console.log(file.path);

    if (file) {
      createTestimonialDto.image = {
        originalname: file.originalname,
        filename: file.filename,
        path: file.path,
      };
    }

    // return

    return this.testimonialService.create(createTestimonialDto);
  }

  @Get()
  // @UseGuards(AuthGuard())
  findAll() {
    return this.testimonialService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.testimonialService.findOne(id);
  }

  @Patch(':id')
  @UseInterceptors(FileInterceptor('image'))
  async updateImage(
    @Param('id') id: string,
    @UploadedFile() file: Express.Multer.File,
    @Body() updateTestimonialDto: CreateTestimonialDto,
  ) {
    // console.log(file.path);

    if (file) {
      updateTestimonialDto.image = {
        originalname: file.originalname,
        filename: file.filename,
        path: file.path,
      };
    }
    {
      return this.testimonialService.update(id, updateTestimonialDto);
    }
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.testimonialService.remove(id);
  }
}
