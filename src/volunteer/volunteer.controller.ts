import {
  Controller,
  Post,
  Get,
  Param,
  Delete,
  Body,
  Patch,
  UseInterceptors,
  UploadedFiles,
} from '@nestjs/common';
import { VolunteerService } from './volunteer.service';
import { CreateVolunteerDto } from './dto/create-volunteer.dto';
import { FileFieldsInterceptor } from '@nestjs/platform-express';
import { LoginVolunteerDto } from './dto/login-volunteer.dto';

import * as bcrypt from 'bcrypt';
import { ResetPasswordDto } from './dto/rest-password.dto';
import { MailService } from './mail.service';
import { ChangePasswordDto } from './dto/change-password.dto';

@Controller('volunteers')
export class VolunteerController {
  constructor(
    private readonly volunteerService: VolunteerService,
    private readonly mailService: MailService,
  ) {}

  @Post()
  @UseInterceptors(
    FileFieldsInterceptor([
      { name: 'profileImage', maxCount: 1 },
      { name: 'biodata', maxCount: 1 },
    ]),
  )
  // async uploadImage(
  //   @UploadedFile() file: Express.Multer.File,
  //   @Body() createMemberDto: CreateMemberDto,
  // )
  async uploadFile(
    @UploadedFiles()
    files: {
      profileImage?: Express.Multer.File[];
      biodata?: Express.Multer.File[];
    },
    @Body()
    createVolunteerDto: CreateVolunteerDto,
  ) {
    // console.log(files.path);

    if (Object.keys(files).length > 0) {
      createVolunteerDto.profileImage = {
        originalname: files.profileImage[0].originalname,
        filename: files.profileImage[0].filename,
        path: files.profileImage[0].path,
      };

      if (files.biodata) {
        createVolunteerDto.biodata = {
          originalname: files.biodata[0].originalname,
          filename: files.biodata[0].filename,
          path: files.biodata[0].path,
        };
      }
    }

    const password = createVolunteerDto.password;
    const hashedPassword = await bcrypt.hash(password, 10);

    createVolunteerDto.password = hashedPassword;

    // return

    await this.mailService.sendMail(
      'kkdwivedi@yahoo.com',
      'Global Academy Of Doctrates: Event Registration',
      this.mailService.generateAdminNotificationHTML(
        createVolunteerDto.title,
        createVolunteerDto.firstName,
        createVolunteerDto.middleName,
        createVolunteerDto.lastName,
        createVolunteerDto.Official_email,
        createVolunteerDto.designation,
        createVolunteerDto.address,
        createVolunteerDto.Contact_phone,
      ),
      // 'Sachin2822k@gmail.com',
      'ritikkumar764585@gmail.com',
    );

    await this.mailService.sendMail(
      createVolunteerDto.Official_email,
      'Global Academy Of Doctrates: Event Registration',
      this.mailService.generateUserConfirmationHTML(
        createVolunteerDto.firstName,
      ),
    );

    console.log('memberId--->', createVolunteerDto.member_id);
    return this.volunteerService.create(createVolunteerDto);
  }

  @Get()
  findAll() {
    return this.volunteerService.findAll();
  }

  @Get('/latest-member')
  getLastMember() {
    return this.volunteerService.getLastMember();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.volunteerService.findOne(id);
  }

  @Patch(':id')
  @UseInterceptors(
    FileFieldsInterceptor([
      { name: 'profileImage', maxCount: 1 },
      { name: 'curriculum_vitae', maxCount: 1 },
    ]),
  )
  async update(
    @UploadedFiles()
    files: {
      profileImage?: Express.Multer.File[];
      biodata?: Express.Multer.File[];
    },
    @Param('id') id: string,
    @Body() updateVolunteerDto: CreateVolunteerDto,
  ) {
    console.log('files-->', files);

    updateVolunteerDto['profileImage'];

    if (Object.keys(files).length > 0) {
      if (files?.profileImage !== undefined) {
        updateVolunteerDto.profileImage = {
          originalname: files.profileImage[0].originalname,
          filename: files.profileImage[0].filename,
          path: files.profileImage[0].path,
        };
      }

      if (files?.biodata !== undefined) {
        updateVolunteerDto.biodata = {
          originalname: files.biodata[0].originalname,
          filename: files.biodata[0].filename,
          path: files.biodata[0].path,
        };
      }
    }

    console.log('update->', updateVolunteerDto);

    return this.volunteerService.update(id, updateVolunteerDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.volunteerService.remove(id);
  }

  @Post('/login')
  volunteerLogin(
    @Body() loginVolunteerDto: LoginVolunteerDto,
  ): Promise<{ userId: string; token: string }> {
    return this.volunteerService.volunteerLogin(loginVolunteerDto);
  }

  @Post('reset-password')
  async resetPassword(@Body() resetPasswordDto: ResetPasswordDto) {
    console.log('email--->', resetPasswordDto.email);
    return this.volunteerService.resetPassword(resetPasswordDto.email);
  }

  @Post('/change-password')
  async changePassword(
    @Body() changePasswordDto: ChangePasswordDto,
  ): Promise<void> {
    await this.volunteerService.ChangePassword(changePasswordDto);
  }
}
