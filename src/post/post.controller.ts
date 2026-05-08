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
import { PostService } from './post.service';
import { CreatePostDto, submittedOpinion } from './dto/create-post.dto';
import { UpdatePostDto } from './dto/update-post.dto';
import { FileFieldsInterceptor } from '@nestjs/platform-express';

@Controller('post')
export class PostController {
  constructor(private readonly postService: PostService) {}

  @Post()
  @UseInterceptors(
    FileFieldsInterceptor([
      { name: 'thumbnail_image', maxCount: 1 },
      { name: 'featured_image', maxCount: 1 },
    ]),
  )
  uploadFile(
    @UploadedFiles()
    files: {
      thumbnail_image?: Express.Multer.File[];
      featured_image?: Express.Multer.File[];
    },
    @Body()
    createPostDto: CreatePostDto,
  ) {
    createPostDto.type = JSON.parse(createPostDto.type);
    if (createPostDto.polls) {
      createPostDto.polls = JSON.parse(createPostDto.polls);
    }
    if (Object.keys(files).length > 0) {
      createPostDto.thumbnail_image = {
        originalname: files.thumbnail_image[0].originalname,
        filename: files.thumbnail_image[0].filename,
        path: files.thumbnail_image[0].path,
      };

      createPostDto.featured_image = {
        originalname: files.featured_image[0].originalname,
        filename: files.featured_image[0].filename,
        path: files.featured_image[0].path,
      };
    }

    return this.postService.create(createPostDto);
  }

  @Get()
  findAll() {
    return this.postService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.postService.findOne(id);
  }

  @Patch(':id')
  @UseInterceptors(
    FileFieldsInterceptor([
      { name: 'thumbnail_image', maxCount: 1 },
      { name: 'featured_image', maxCount: 1 },
    ]),
  )
  update(
    @UploadedFiles()
    files: {
      thumbnail_image?: Express.Multer.File[];
      featured_image?: Express.Multer.File[];
    },
    @Param('id') id: string,
    @Body() updatePostDto: UpdatePostDto,
  ) {
    if (Object.keys(files).length > 0) {
      updatePostDto.thumbnail_image = {
        originalname: files.thumbnail_image[0].originalname,
        filename: files.thumbnail_image[0].filename,
        path: files.thumbnail_image[0].path,
      };

      updatePostDto.featured_image = {
        originalname: files.featured_image[0].originalname,
        filename: files.featured_image[0].filename,
        path: files.featured_image[0].path,
      };
    }

    return this.postService.update(id, updatePostDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.postService.remove(id);
  }

  @Patch('opinion/:id')
  addOpinion(@Param('id') id: string, @Body() opinion: Array<object>) {
    return this.postService.addOpinion(id, opinion);
  }

  @Patch('votes/:id/:vote')
  pollSubmit(@Param('id') id: string, @Param('vote') vote: string) {
    // console.log(vote);
    return this.postService.pollSubmit(id, vote);
  }
}
