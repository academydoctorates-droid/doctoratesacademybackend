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
  UseGuards,
} from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';
import { MembersService } from './members.service';
import { CreateMemberDto } from './dto/create-member.dto';
import { UpdateMemberDto } from './dto/update-member.dto';
import { FileFieldsInterceptor } from '@nestjs/platform-express';

import * as bcrypt from 'bcrypt';
import { LoginMemberDto } from './dto/login-member.dto';
import { ResetPasswordDto } from './dto/rest-password.dto';
import { MailService } from './mail.service';
import { PdfService } from 'src/pdf/pdf.service';
import * as fs from 'fs';
import * as path from 'path';
import { ChangePasswordDto } from './dto/change-password.dto';

function formatDate(date: Date): string {
  return new Intl.DateTimeFormat('en-GB', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
  }).format(date);
}

@Controller('members')
export class MembersController {
  constructor(
    private membersService: MembersService,
    private readonly mailService: MailService,
    private readonly pdfService: PdfService,
  ) {}

  private attachmentTemplateHTML(
    name: string,
    date: string,
    address: string,
    referenceNumber: string,
  ): string {
    const filePath = path.resolve(__dirname, '../../utils/template.html');
    let template = fs.readFileSync(filePath, 'utf8');

    template = template.replace('${name}', name);
    template = template.replace('${date}', date);
    template = template.replace('${address}', address);
    template = template.replace('${referenceNumber}', referenceNumber);

    return template;
  }

  @Post()
  @UseInterceptors(
    FileFieldsInterceptor([
      { name: 'profileImage', maxCount: 1 },
      { name: 'curriculum_vitae', maxCount: 1 },
    ]),
  )
  // async uploadImage(
  //   @UploadedFile() file: Express.Multer.File,
  //   @Body() createMemberDto: CreateMemberDto,
  // )
  // async uploadFile(
  //   @UploadedFiles()
  //   files: {
  //     profileImage?: Express.Multer.File[];
  //     curriculum_vitae?: Express.Multer.File[];
  //   },
  //   @Body()
  //   createMemberDto: CreateMemberDto,
  // ) {
  //   // console.log(files.path);

  //   if (Object.keys(files).length > 0) {
  //     if (files.profileImage) {
  //       createMemberDto.profileImage = {
  //         originalname: files.profileImage[0].originalname,
  //         filename: files.profileImage[0].filename,
  //         path: files.profileImage[0].path,
  //       };
  //     }

  //     if (files.curriculum_vitae) {
  //       createMemberDto.curriculum_vitae = {
  //         originalname: files.curriculum_vitae[0].originalname,
  //         filename: files.curriculum_vitae[0].filename,
  //         path: files.curriculum_vitae[0].path,
  //       };
  //     }
  //   }

  //   const password = createMemberDto.password;
  //   const hashedPassword = await bcrypt.hash(password, 10);

  //   createMemberDto.password = hashedPassword;
  //   const memberId = createMemberDto.member_id;
  //   console.log('memberid--->', memberId);

  //   const memberData = this.membersService.create(createMemberDto);

  //   const formattedDate = formatDate(new Date());
  //   const htmlContent = this.attachmentTemplateHTML(
  //     createMemberDto.firstName,
  //     formattedDate,
  //     createMemberDto.address,
  //     (await memberData).member_id,
  //   );

  //   const pdfBuffer = await this.pdfService.generatePdf(htmlContent);

  //   // return
  //   // console.log("createMember->", createMemberDto)
  //   await this.mailService.sendMail(
  //     'kkdwivedi@yahoo.com',
  //     'Global Academy Of Doctrates: Membership Registration',
  //     this.mailService.generateAdminNotificationHTML(
  //       createMemberDto.firstName,
  //       createMemberDto.Personal_email,
  //       createMemberDto.designation,
  //       createMemberDto.address,
  //       createMemberDto.membershipType,
  //       createMemberDto.Contact_phone,
  //       createMemberDto.Institution,
  //     ),
  //     // 'Sachin2822k@gmail.com',
  //     'ritikkumar764585@gmail.com',
  //   );

  //   await this.mailService.sendMail(
  //     createMemberDto.Personal_email,
  //     'Global Academy Of Doctrates: Membership Registration',
  //     this.mailService.generateUserConfirmationHTML(createMemberDto.firstName),
  //     null,
  //     [
  //       {
  //         filename: 'attachment.pdf',
  //         content: pdfBuffer,
  //       },
  //     ],
  //   );

  //   return memberData;
  // }
  async uploadFile(
    @UploadedFiles()
    files: {
      profileImage?: Express.Multer.File[];
      curriculum_vitae?: Express.Multer.File[];
    },
    @Body()
    createMemberDto: CreateMemberDto,
  ) {
    if (Object.keys(files).length > 0) {
      if (files.profileImage) {
        createMemberDto.profileImage = {
          originalname: files.profileImage[0].originalname,
          filename: files.profileImage[0].filename,
          path: files.profileImage[0].path,
        };
      }

      if (files.curriculum_vitae) {
        createMemberDto.curriculum_vitae = {
          originalname: files.curriculum_vitae[0].originalname,
          filename: files.curriculum_vitae[0].filename,
          path: files.curriculum_vitae[0].path,
        };
      }
    }

    const password = createMemberDto.password;
    const hashedPassword = await bcrypt.hash(password, 10);

    createMemberDto.password = hashedPassword;
    const memberId = createMemberDto.member_id;
    console.log('memberid--->', memberId);

    const memberData = await this.membersService.create(createMemberDto);

    const formattedDate = formatDate(new Date());
    const htmlContent = this.attachmentTemplateHTML(
      createMemberDto.firstName,
      formattedDate,
      createMemberDto.address,
      memberData.member_id,
    );

    let pdfBuffer: Buffer | null = null;

    try {
      // Attempt to generate PDF
      pdfBuffer = await this.pdfService.generatePdf(htmlContent);
    } catch (error) {
      console.error('Error generating PDF:', error);
      // Proceed without the PDF attachment
    }

    // Send admin notification email
    await this.mailService.sendMail(
      'kkdwivedi@yahoo.com',
      'Global Academy Of Doctrates: Membership Registration',
      this.mailService.generateAdminNotificationHTML(
        createMemberDto.firstName,
        createMemberDto.Personal_email,
        createMemberDto.designation,
        createMemberDto.address,
        createMemberDto.membershipType,
        createMemberDto.Contact_phone,
        createMemberDto.Institution,
      ),
      'ritikkumar764585@gmail.com',
    );

    // Send user confirmation email
    await this.mailService.sendMail(
      createMemberDto.Personal_email,
      'Global Academy Of Doctrates: Membership Registration',
      this.mailService.generateUserConfirmationHTML(createMemberDto.firstName),
      null,
      pdfBuffer
        ? [
            {
              filename: 'attachment.pdf',
              content: pdfBuffer,
            },
          ]
        : null, // Attach PDF only if it was successfully generated
    );

    return memberData;
  }

  @Get()
  findAll() {
    console.log('get request ');
    return this.membersService.findAll();
  }

  @Get('/latest-member')
  getLastMember() {
    return this.membersService.getLastMember();
  }

  @Get(':id')
  @UseGuards(AuthGuard())
  findOne(@Param('id') id: string) {
    return this.membersService.findOne(id);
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
      curriculum_vitae?: Express.Multer.File[];
    },
    @Param('id') id: string,
    @Body() updateMemberDto: UpdateMemberDto,
  ) {
    console.log('files-->', files);

    updateMemberDto['profileImage'];

    if (Object.keys(files).length > 0) {
      if (files?.profileImage !== undefined) {
        updateMemberDto.profileImage = {
          originalname: files.profileImage[0].originalname,
          filename: files.profileImage[0].filename,
          path: files.profileImage[0].path,
        };
      }

      if (files?.curriculum_vitae !== undefined) {
        updateMemberDto.curriculum_vitae = {
          originalname: files.curriculum_vitae[0].originalname,
          filename: files.curriculum_vitae[0].filename,
          path: files.curriculum_vitae[0].path,
        };
      }
    }

    console.log('update->', updateMemberDto);

    return this.membersService.update(id, updateMemberDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.membersService.remove(id);
  }

  @Post('/login')
  memberLogin(
    @Body() loginMemberDto: LoginMemberDto,
  ): Promise<{ token: string }> {
    return this.membersService.memberLogin(loginMemberDto);
  }

  @Post('reset-password')
  async resetPassword(@Body() resetPasswordDto: ResetPasswordDto) {
    // console.log('email--->', resetPasswordDto.email);
    return this.membersService.resetPassword(resetPasswordDto.email);
  }

  @Post('/change-password')
  async changePassword(
    @Body() changePasswordDto: ChangePasswordDto,
  ): Promise<void> {
    await this.membersService.ChangePassword(changePasswordDto);
  }
}

// import {
//   Controller,
//   Get,
//   Post,
//   Body,
//   Patch,
//   Param,
//   Delete,
//   UseInterceptors,
//   UploadedFile,
//   UploadedFiles,
// } from '@nestjs/common';
// import { MembersService } from './members.service';
// import { CreateMemberDto } from './dto/create-member.dto';
// import { UpdateMemberDto } from './dto/update-member.dto';
// import {
//   FileFieldsInterceptor,
//   FileInterceptor,
// } from '@nestjs/platform-express';
// import { log } from 'console';
// import * as bcrypt from 'bcrypt';
// import { LoginMemberDto } from './dto/login-member.dto';

// @Controller('members')
// export class MembersController {
//   constructor(private readonly membersService: MembersService) {}

//   @Post()
//   @UseInterceptors(
//     FileFieldsInterceptor([
//       { name: 'profileImage', maxCount: 1 },
//       { name: 'curriculum_vitae', maxCount: 1 },
//     ]),
//   )
//   // async uploadImage(
//   //   @UploadedFile() file: Express.Multer.File,
//   //   @Body() createMemberDto: CreateMemberDto,
//   // )
//   async uploadFile(
//     @UploadedFiles()
//     files: {
//       profileImage?: Express.Multer.File[];
//       curriculum_vitae?: Express.Multer.File[];
//     },
//     @Body()
//     createMemberDto: CreateMemberDto,
//   ) {
//     // console.log(files.path);

//     if (Object.keys(files).length > 0) {
//       createMemberDto.profileImage = {
//         originalname: files.profileImage[0].originalname,
//         filename: files.profileImage[0].filename,
//         path: files.profileImage[0].path,
//       };

//       createMemberDto.curriculum_vitae = {
//         originalname: files.curriculum_vitae[0].originalname,
//         filename: files.curriculum_vitae[0].filename,
//         path: files.curriculum_vitae[0].path,
//       };
//     }

//     const password = createMemberDto.password;
//     const hashedPassword = await bcrypt.hash(password, 10);

//     createMemberDto.password = hashedPassword;

//     // return

//     return this.membersService.create(createMemberDto);
//   }

//   @Get()
//   findAll() {
//     return this.membersService.findAll();
//   }

//   @Get(':id')
//   findOne(@Param('id') id: string) {
//     return this.membersService.findOne(id);
//   }

//   @Patch(':id')
//   @UseInterceptors(
//     FileFieldsInterceptor([
//       { name: 'profileImage', maxCount: 1 },
//       { name: 'curriculum_vitae', maxCount: 1 },
//     ]),
//   )
//   async update(
//     @UploadedFiles()
//     files: {
//       profileImage?: Express.Multer.File[];
//       curriculum_vitae?: Express.Multer.File[];
//     },
//     @Param('id') id: string,
//     @Body() updateMemberDto: UpdateMemberDto,
//   ) {
//     console.log('files-->', files);

//     updateMemberDto['profileImage'];

//     if (Object.keys(files).length > 0) {
//       if (files?.profileImage !== undefined) {
//         updateMemberDto.profileImage = {
//           originalname: files.profileImage[0].originalname,
//           filename: files.profileImage[0].filename,
//           path: files.profileImage[0].path,
//         };
//       }

//       if (files?.curriculum_vitae !== undefined) {
//         updateMemberDto.curriculum_vitae = {
//           originalname: files.curriculum_vitae[0].originalname,
//           filename: files.curriculum_vitae[0].filename,
//           path: files.curriculum_vitae[0].path,
//         };
//       }
//     }

//     console.log('update->', updateMemberDto);

//     return this.membersService.update(id, updateMemberDto);
//   }

//   @Delete(':id')
//   remove(@Param('id') id: string) {
//     return this.membersService.remove(id);
//   }

//   @Post('login')
//   memberLogin(@Body() loginMemberDto: LoginMemberDto) {
//     console.log('loginDto--<', loginMemberDto);
//     return this.membersService.memberLogin(loginMemberDto);
//   }
// }
