import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { JwtModule } from '@nestjs/jwt';
import { MongooseModule } from '@nestjs/mongoose';
import { PassportModule } from '@nestjs/passport';
import { UserController } from './users.controller';
import { UserService } from './users.service';
import { JwtStrategy } from '../auth/jwt.strategy';
import { UserSchema } from './user.schema';
import { Member, MemberSchema } from 'src/members/entities/member.entity';
import { MembersService } from 'src/members/members.service';
import { VolunteerSchema } from 'src/volunteer/entities/volunteer.entity';

@Module({
  imports: [
    PassportModule.register({ defaultStrategy: 'jwt' }),
    JwtModule.registerAsync({
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: (config: ConfigService) => {
        return {
          secret: 'secret32',
          signOptions: {
            expiresIn: '7d',
          },
        };
      },
    }),
    MongooseModule.forFeature([{ name: 'User', schema: UserSchema }]),
    MongooseModule.forFeature([{ name: 'Member', schema: MemberSchema }]),
    MongooseModule.forFeature([{ name: 'Volunteer', schema: VolunteerSchema }]),
    
  ],
  controllers: [UserController],
  providers: [UserService, JwtStrategy],
  exports: [JwtStrategy, PassportModule],
})
export class UserModule {}
