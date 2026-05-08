import { Controller, Get, Post, Body, Patch, Param, Delete, UseInterceptors, UploadedFiles, NotFoundException, BadRequestException } from '@nestjs/common';
import { PublicationsService } from './publications.service';
import { CreatePublicationDto } from './dto/create-publication.dto';
import { UpdatePublicationDto } from './dto/update-publication.dto';
import { FileFieldsInterceptor } from '@nestjs/platform-express';

@Controller('publications')
export class PublicationsController {
  constructor(private readonly publicationsService: PublicationsService) {}

  @Post()
  @UseInterceptors(
    FileFieldsInterceptor([
      { name: 'thumbnail_image', maxCount: 1 },
      { name: 'file', maxCount: 1 },
    ]),
  )
  async uploadFile(
    @UploadedFiles() files: { thumbnail_image?: Express.Multer.File[]; file?: Express.Multer.File[] },
    @Body() createPublicationDto: CreatePublicationDto
  ) {
    console.log('DTO -->', createPublicationDto);
    console.log('Received Files:', files);

    if (!files || (!files.thumbnail_image && !files.file)) {
      throw new BadRequestException('No files uploaded!');
    }

    // Store file metadata if exists
    if (files?.thumbnail_image?.length) {
      createPublicationDto.thumbnail_image = {
        originalname: files.thumbnail_image[0].originalname,
        filename: files.thumbnail_image[0].filename,
        path: `/uploads/${files.thumbnail_image[0].filename}`, // Relative Path
      };
    }

    if (files?.file?.length) {
      createPublicationDto.file = {
        originalname: files.file[0].originalname,
        filename: files.file[0].filename,
        path: `/uploads/${files.file[0].filename}`, // Relative Path
      };
    }

    return this.publicationsService.create(createPublicationDto);
  }

  @Get()
  findAll() {
    return this.publicationsService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.publicationsService.findOne(id);
  }

  // @Patch(':id')
  // update(@Param('id') id: string, @Body() updatePublicationDto: UpdatePublicationDto) {
  //   return this.publicationsService.update(+id, updatePublicationDto);
  // }

  @Patch(':id')
  @UseInterceptors(
    FileFieldsInterceptor([
      { name: 'thumbnail_image', maxCount: 1 },
      { name: 'file', maxCount: 1 },
    ]),
  )
  async update(
    @UploadedFiles() files: { thumbnail_image?: Express.Multer.File[]; file?: Express.Multer.File[] },
    @Param('id') id: string,
    @Body() updatePublicationDto: UpdatePublicationDto
  ) {
    console.log('Received Files:', files);
  
    // ✅ Fetch existing publication to preserve previous data
    const existingPublication = await this.publicationsService.findOne(id);
    if (!existingPublication) {
      throw new NotFoundException('Publication not found');
    }
  
    // ✅ Preserve existing thumbnail_image if not updated
    if (files?.thumbnail_image && files.thumbnail_image.length > 0) {
      updatePublicationDto.thumbnail_image = {
        originalname: files.thumbnail_image[0].originalname,
        filename: files.thumbnail_image[0].filename,
        path: files.thumbnail_image[0].path,
      };
    } else {
      updatePublicationDto.thumbnail_image = existingPublication.thumbnail_image;
    }
  
    // ✅ Preserve existing file if not updated
    if (files?.file && files.file.length > 0) {
      updatePublicationDto.file = {
        originalname: files.file[0].originalname,
        filename: files.file[0].filename,
        path: files.file[0].path,
      };
    } else {
      updatePublicationDto.file = existingPublication.file;
    }
  
    return this.publicationsService.update(id, updatePublicationDto);
  }
  
  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.publicationsService.remove(id);
  }
}
