import {
  BadRequestException,
  Injectable,
  InternalServerErrorException,
  NotFoundException,
  UnauthorizedException,
} from '@nestjs/common';
import { CreateMemberDto } from './dto/create-member.dto';
import { UpdateMemberDto } from './dto/update-member.dto';
import { InjectModel } from '@nestjs/mongoose';
import { Member } from './entities/member.entity';
import { Model } from 'mongoose';
import { LoginMemberDto } from './dto/login-member.dto';
import * as bcrypt from 'bcrypt';
import { JwtService } from '@nestjs/jwt';
import { ResetPasswordDto } from './dto/rest-password.dto';
import { MailService } from './mail.service';
import { use } from 'passport';

@Injectable()
export class MembersService {
  constructor(
    @InjectModel(Member.name)
    private memberModel: Model<Member>,
    private jwtServices: JwtService,
    private mailService: MailService,
  ) {}

  async create(createMemberDto: CreateMemberDto) {
    const lastMember = await this.memberModel.findOne().sort({ createdAt: -1 });
    const lastMemberId = lastMember.member_id;
    console.log('lastmember-->', lastMemberId);

    // function incrementId(currentId, membershipType) {
    //   // Get the current year in YY format
    //   const year = new Date().getFullYear().toString().slice(-2);

    //   // Extract the numeric part of the ID
    //   const numericPart = parseInt(currentId.slice(-4), 10);

    //   // Increment the numeric part
    //   const incrementedNumericPart = numericPart + 1;

    //   // Format the incremented part back into the format with leading zeros
    //   const formattedNumericPart = incrementedNumericPart
    //     .toString()
    //     .padStart(4, '0');

    //   // Construct the new ID with the current year
    //   const newId = `${membershipType}-${year}-${formattedNumericPart}`;

    //   return newId;
    // }

    function incrementId(currentId, membershipType) {
      // Get the current year in YY format
      const year = new Date().getFullYear().toString().slice(-2);

      // Extract the numeric part of the ID
      const numericPart = parseInt(currentId.slice(-4), 10);

      // Increment the numeric part
      const incrementedNumericPart = (numericPart + 1) % 10000;

      // Format the incremented part back into the format with leading zeros
      const formattedNumericPart = incrementedNumericPart
        .toString()
        .padStart(4, '0');

      // Construct the new ID with the current year
      const newId = `${membershipType}-${year}-${formattedNumericPart}`;

      return newId;
    }

    const membershipType = createMemberDto.membershipType;

    switch (membershipType) {
      case 'Life Member (Indian) Fee @ INR-10,500':
        createMemberDto.member_id = incrementId(lastMemberId, 'LMI');

        break;

      case 'Life Member (International) Fee @ USD-525':
        createMemberDto.member_id = incrementId(lastMemberId, 'LMF');

        break;

      case 'Annual Member (Indian) Fee @ INR-2500':
        createMemberDto.member_id = incrementId(lastMemberId, 'AMI');

        break;

      case 'Annual Member (International) Fee @ USD-125':
        createMemberDto.member_id = incrementId(lastMemberId, 'AMF');

        break;

      case 'Institutional Member (Indian) Fee @ INR-51000':
        createMemberDto.member_id = incrementId(lastMemberId, 'IMI');

        break;

      case 'Institutional Member (International) Fee @ USD-2100':
        createMemberDto.member_id = incrementId(lastMemberId, 'IMF');
        break;

      case 'Corporate Member (Indian) Fee @ INR-51000':
        createMemberDto.member_id = incrementId(lastMemberId, 'CMI');
        break;

      case 'Corporate Member (International) Fee @ USD-2100':
        createMemberDto.member_id = incrementId(lastMemberId, 'CMF');

        break;

      case 'Honorary Member (only by invitation)':
        createMemberDto.member_id = incrementId(lastMemberId, 'HM');

        break;

      case 'Founding Member (only by invitation)':
        createMemberDto.member_id = incrementId(lastMemberId, 'FM');
        break;

      case 'Associate Member (Indian) Fee @ INR-5500':
        createMemberDto.member_id = incrementId(lastMemberId, 'ASI');
        break;

      case 'Associate Member (International) Fee @ USD-275':
        createMemberDto.member_id = incrementId(lastMemberId, 'ASF');
        break;

      default:
        console.log('Unknown membership type');
    }
    return this.memberModel.create(createMemberDto);
    // console.log(createMemberDto.member_id)
  }

  async findAll(): Promise<Member[]> {
    return this.memberModel.find({});
  }

  async findOne(id: string): Promise<Member> {
    return this.memberModel.findById(id);
  }

  update(id: string, updateMemberDto: UpdateMemberDto) {
    return this.memberModel.findByIdAndUpdate(id, updateMemberDto);
  }

  remove(id: string) {
    return this.memberModel.findByIdAndDelete(id);
  }
  async memberLogin(
    loginMemberDto: LoginMemberDto,
  ): Promise<{ token: string; userId: string }> {
    const { email, password } = loginMemberDto;
    const user = await this.memberModel.findOne({
      Official_email: email,
    });

    if (!user) {
      throw new UnauthorizedException('Invalid email or password');
    }
    console.log('Entered Password:', password);
    console.log('Stored Password:', user.password);
    const isPasswordMatched = await bcrypt.compare(password, user.password);

    if (!isPasswordMatched) {
      throw new UnauthorizedException('Invalid email or password');
    }

    const token = this.jwtServices.sign({ _id: user.id });
    return { userId: user.id, token };
  }

  async getLastMember() {
    return this.memberModel.findOne().sort({ createdAt: -1 });
  }

  async resetPassword(email: string): Promise<void> {
    try {
      // Find user by email
      console.log('email--->', email);
      const user = await this.memberModel.findOne({ Official_email: email });

      console.log('user---->', user);

      if (!user) {
        throw new UnauthorizedException('User not found');
      }

      // Generate a random password
      const newPassword = this.generateRandomPassword();

      // Hash the new password
      const hashedPassword = await bcrypt.hash(newPassword, 10);

      // Update user's password in the database
      await this.memberModel.findByIdAndUpdate(user._id, {
        password: hashedPassword,
      });

      // Send the email with the new password
      const emailSent = await this.mailService.sendMailUser(
        email,
        'Password Reset',
        this.mailService.generatePasswordResetHTML(email, newPassword),
      );

      if (!emailSent) {
        throw new Error('Failed to send password reset email');
      }
    } catch (error) {
      console.error(error);
      throw error;
    }
  }

  async ChangePassword(resetPasswordDto) {
    const { email, newPassword } = resetPasswordDto;

    if (!newPassword) {
      throw new BadRequestException('New password is required');
    }

    try {
      // Find the user by email
      const user = await this.memberModel.findOne({ Official_email: email });

      // Throw a NotFoundException if no user is found
      if (!user) {
        throw new NotFoundException('User not found');
      }

      // Hash the new password
      const hashedPassword = await bcrypt.hash(newPassword, 10);

      // Update the user's password directly in the database
      await this.memberModel.findByIdAndUpdate(user._id, {
        password: hashedPassword,
      });

      // Return a success message or any other relevant response
      return 'Password updated successfully';
    } catch (error) {
      // Log the error to the console
      console.error('Error resetting password:', error);

      // Throw an InternalServerErrorException with a generic error message
      throw new InternalServerErrorException('Failed to update password');
    }
  }

  private generateRandomPassword(length: number = 12): string {
    const charset =
      'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
    let password = '';
    for (let i = 0; i < length; i++) {
      const randomIndex = Math.floor(Math.random() * charset.length);
      password += charset[randomIndex];
    }
    return password;
  }
}

// import { Injectable, UnauthorizedException } from '@nestjs/common';
// import { CreateMemberDto } from './dto/create-member.dto';
// import { UpdateMemberDto } from './dto/update-member.dto';
// import { InjectModel } from '@nestjs/mongoose';
// import { Member } from './entities/member.entity';
// import { Model } from 'mongoose';
// import { LoginMemberDto } from './dto/login-member.dto';
// import * as bcrypt from 'bcrypt';

// @Injectable()
// export class MembersService {
//   constructor(
//     @InjectModel(Member.name) private readonly memberModel: Model<Member>,
//   ) {}

//   async create(createMemberDto: CreateMemberDto) {
//     return this.memberModel.create(createMemberDto);
//   }

//   async findAll(): Promise<Member[]> {
//     return this.memberModel.find({});
//   }

//   async findOne(id: string): Promise<Member> {
//     return this.memberModel.findById(id);
//   }

//   update(id: string, updateMemberDto: UpdateMemberDto) {
//     return this.memberModel.findByIdAndUpdate(id, updateMemberDto);
//   }

//   remove(id: string) {
//     return this.memberModel.findByIdAndDelete(id);
//   }
//   async memberLogin(loginMemberDto: LoginMemberDto) {
//     const { email, password } = loginMemberDto;
//     const user = await this.memberModel.findOne({
//       Official_email: email,
//     });

//     if (!user) {
//       throw new UnauthorizedException('Invalid email or password');
//     }

//     const isPasswordMatched = await bcrypt.compare(password, user.password);

//     if (!isPasswordMatched) {
//       throw new UnauthorizedException('Invalid email or password');
//     }

//     return {
//       userId: user._id,
//       firstName: user.firstName,
//       lastName: user.familyName,
//       email: user.Official_email,
//     };
//   }
// }
