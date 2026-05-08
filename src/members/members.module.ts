import { Module } from '@nestjs/common';
import { MembersService } from './members.service';
import { MembersController } from './members.controller';
import { MulterModule } from '@nestjs/platform-express';
import { diskStorage } from 'multer';
import { MongooseModule } from '@nestjs/mongoose';
import { Member, MemberSchema } from './entities/member.entity';
import { PassportModule } from '@nestjs/passport';
import { JwtModule } from '@nestjs/jwt';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { JwtStrategy1 } from 'src/auth/jwt1.strategy';
import { User, UserSchema } from 'src/users/user.schema';
import { MailService } from './mail.service';
import { PdfModule } from 'src/pdf/pdf.module';

@Module({
  imports: [
    PassportModule.register({ defaultStrategy: 'jwt' }),
    JwtModule.registerAsync({
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: () => {
        return {
          secret: 'secret32',
          signOptions: {
            expiresIn: '180d',
          },
        };
      },
    }),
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
    MongooseModule.forFeature([{ name: Member.name, schema: MemberSchema }]),
    MongooseModule.forFeature([{ name: User.name, schema: UserSchema }]),
    PdfModule,
  ],
  controllers: [MembersController],
  providers: [MembersService, JwtStrategy1, MailService],
  exports: [JwtStrategy1, PassportModule],
})
export class MembersModule {}

// import { Module } from '@nestjs/common';
// import { MembersService } from './members.service';
// import { MembersController } from './members.controller';
// import { MulterModule } from '@nestjs/platform-express';
// import { diskStorage } from 'multer';
// import { MongooseModule } from '@nestjs/mongoose';
// import { Member, MemberSchema } from './entities/member.entity';

// @Module({
//   imports: [
//     MulterModule.register({
//       storage: diskStorage({
//         destination: './uploads',
//         filename: (req, file, callback) => {
//           const uniqueSuffix =
//             Date.now() + '-' + Math.round(Math.random() * 1e9);
//           const originalnameWithoutSpaces = file.originalname.replace(
//             /\s+/g,
//             '-',
//           );
//           callback(null, `${uniqueSuffix}-${originalnameWithoutSpaces}`);
//         },
//       }),
//     }),
//     MongooseModule.forFeature([{ name: Member.name, schema: MemberSchema }]),
//   ],
//   controllers: [MembersController],
//   providers: [MembersService],
// })
// export class MembersModule {}
