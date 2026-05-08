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
import { EventFormService } from './event-form.service';
import { CreateEventFormDto } from './dto/create-event-form.dto';
import { UpdateEventFormDto } from './dto/update-event-form.dto';
import { FileFieldsInterceptor } from '@nestjs/platform-express';
import { MailService } from './mail.service';

@Controller('event-form')
export class EventFormController {
  constructor(
    private readonly eventFormService: EventFormService,
    private readonly mailService: MailService,
  ) {}

  @Post()
  @UseInterceptors(FileFieldsInterceptor([{ name: 'abstract', maxCount: 1 }]))
  async uploadFile(
    @UploadedFiles() files: { abstract?: Express.Multer.File[] },
    @Body() createEventFormDto: CreateEventFormDto,
  ) {
    if (files.abstract) {
      createEventFormDto.abstract = {
        originalname: files.abstract[0].originalname,
        filename: files.abstract[0].filename,
        path: files.abstract[0].path,
      };
    }
    await this.mailService.sendMail(
      'kkdwivedi@yahoo.com',

      'Global Academy Of Doctrates: Event Registration',
      this.mailService.generateAdminNotificationHTML(
        // middleNamemiddleName

        createEventFormDto.firstName,
        createEventFormDto.middleName,
        createEventFormDto.familyName,
        createEventFormDto.email,
        createEventFormDto.designation,
        createEventFormDto.institute,
        createEventFormDto.address,
        createEventFormDto.phone,
        createEventFormDto.paymentOfRegistrationFee,
      ),
      // 'Sachin2822k@gmail.com',
      'ritikkumar764585@gmail.com',
    );

    await this.mailService.sendMail(
      createEventFormDto.email,
      'Global Academy Of Doctrates: Event Registration',
      this.mailService.generateUserConfirmationHTML(
        createEventFormDto.firstName,
        createEventFormDto.email,
      ),
    );
    return this.eventFormService.create(createEventFormDto);
  }

  @Get()
  findAll() {
    return this.eventFormService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.eventFormService.findOne(id);
  }
  @Get('event/:eventId')
  findByEventId(@Param('eventId') eventId: string) {
    console.log('eventId--->', eventId);
    return this.eventFormService.findByEventId(eventId);
  }

  @Patch(':id')
  @UseInterceptors(FileFieldsInterceptor([{ name: 'abstract', maxCount: 1 }]))
  async update(
    @UploadedFiles() files: { abstract?: Express.Multer.File[] },
    @Param('id') id: string,
    @Body() updateEventFormDto: UpdateEventFormDto,
  ) {
    if (files?.abstract) {
      updateEventFormDto.abstract = {
        originalname: files.abstract[0].originalname,
        filename: files.abstract[0].filename,
        path: files.abstract[0].path,
      };
    }
    return this.eventFormService.update(id, updateEventFormDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.eventFormService.remove(id);
  }
}
