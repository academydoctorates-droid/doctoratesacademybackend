import { Module } from '@nestjs/common';
import { EventFormService } from './event-form.service';
import { EventFormController } from './event-form.controller';
import { EventForm, EventFormSchema } from './entities/event-form.entity';
import { MulterModule } from '@nestjs/platform-express';
import { diskStorage } from 'multer';
import { MongooseModule } from '@nestjs/mongoose';
import { MailService } from './mail.service';

@Module({
  imports: [
    MulterModule.register({
      storage: diskStorage({
        destination: './uploads',
        filename: (req, file, callback) => {
          const uniqueSuffix =
            Date.now() + '-' + Math.round(Math.random() * 1e9);
          const originalnameWithoutSpaces = file.originalname.replace(
            /\s+/g,
            '-',
          );
          callback(null, `${uniqueSuffix}-${originalnameWithoutSpaces}`);
        },
      }),
    }),
    MongooseModule.forFeature([
      { name: EventForm.name, schema: EventFormSchema },
    ]),
  ],
  controllers: [EventFormController],
  providers: [EventFormService, MailService],
})
export class EventFormModule {}
