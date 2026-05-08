import {
  BadRequestException,
  Injectable,
  InternalServerErrorException,
  NotFoundException,
  UnauthorizedException,
} from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Volunteer } from './entities/volunteer.entity';
import { CreateVolunteerDto } from './dto/create-volunteer.dto';
import { LoginVolunteerDto } from './dto/login-volunteer.dto';
import * as bcrypt from 'bcrypt';
import { JwtService } from '@nestjs/jwt';
import { ResetPasswordDto } from './dto/rest-password.dto';
import { MailService } from './mail.service';

@Injectable()
export class VolunteerService {
  constructor(
    @InjectModel(Volunteer.name)
    private readonly volunteerModel: Model<Volunteer>,
    private mailService: MailService,
    private jwtServices: JwtService,
  ) {}

  async create(createVolunteerDto: CreateVolunteerDto) {
    const lastMember = await this.volunteerModel
      .findOne()
      .sort({ createdAt: -1 });
    let lastMemberId: string;
    if (lastMember) {
      lastMemberId = lastMember.member_id;
    } else {
      lastMemberId = 'V-24-0000';
    }

    function incrementId(currentId, volunteerSupport) {
      // Get the current year in YY format
      const year = new Date().getFullYear().toString().slice(-2);

      // Extract the numeric part of the ID
      const numericPart = parseInt(currentId.slice(-4), 10);

      // Increment the numeric part
      const incrementedNumericPart = numericPart + 1;

      // Format the incremented part back into the format with leading zeros
      const formattedNumericPart = incrementedNumericPart
        .toString()
        .padStart(4, '0');

      // Construct the new ID with the current year
      const newId = `${volunteerSupport}-${year}-${formattedNumericPart}`;

      return newId;
    }

    createVolunteerDto.member_id = incrementId(lastMemberId, 'V');

    let volunteerSupport = createVolunteerDto.volunteerSupport;

    // switch (volunteerSupport) {
    //   case "Life Member (Indian) Fee @ INR-10,500":
    //     createVolunteerDto.member_id= incrementId(lastMemberId,"LMI")

    //     break;

    //   case "Life Member (International) Fee @ USD-525":
    //     createVolunteerDto.member_id= incrementId(lastMemberId,"LMF")

    //     break;

    //   case "Annual Member (Indian) Fee @ INR-2500":
    //     createVolunteerDto.member_id= incrementId(lastMemberId,"AMI")

    //     break;

    //   case "Annual Member (International) Fee @ USD-125":
    //     createVolunteerDto.member_id= incrementId(lastMemberId,"AMF")

    //     break;

    //   case "Institutional Member (Indian) Fee @ INR-51000":
    //     createVolunteerDto.member_id= incrementId(lastMemberId,"IMI")

    //     break;

    //   case "Institutional Member (International) Fee @ USD-2100":

    //   createVolunteerDto.member_id= incrementId(lastMemberId,"IMF")
    //     break;

    //   case "Corporate Member (Indian) Fee @ INR-51000":

    //   createVolunteerDto.member_id= incrementId(lastMemberId,"CMI")
    //     break;

    //   case "Corporate Member (International) Fee @ USD-2100":
    //     createVolunteerDto.member_id= incrementId(lastMemberId,"CMF")

    //     break;

    //   case "Honorary Member (only by invitation)":
    //     createVolunteerDto.member_id= incrementId(lastMemberId,"HM")

    //     break;

    //   case "Founding Member (only by invitation)":
    //     createVolunteerDto.member_id= incrementId(lastMemberId,"FM")
    //     break;

    //   default:
    //     console.log("Unknown membership type");

    // }
    return this.volunteerModel.create(createVolunteerDto);
    // console.log(createMemberDto.member_id)
  }

  async findAll(): Promise<Volunteer[]> {
    return this.volunteerModel.find({});
  }

  async findOne(id: string): Promise<Volunteer> {
    return this.volunteerModel.findById(id);
  }

  update(id: string, updateVolunteerDto: CreateVolunteerDto) {
    return this.volunteerModel.findByIdAndUpdate(id, updateVolunteerDto);
  }

  remove(id: string) {
    return this.volunteerModel.findByIdAndDelete(id);
  }

  async volunteerLogin(
    LoginVolunteerDto: LoginVolunteerDto,
  ): Promise<{ token: string; userId: string }> {
    const { email, password } = LoginVolunteerDto;
    const user = await this.volunteerModel.findOne({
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
    return { userId: String(user._id), token };
  }

  async getLastMember() {
    return this.volunteerModel.findOne().sort({ createdAt: -1 });
  }

  async resetPassword(email: string): Promise<void> {
    try {
      // Find user by email
      console.log('email--->', email);
      const user = await this.volunteerModel.findOne({ Official_email: email });

      console.log('user---->', user);

      if (!user) {
        throw new UnauthorizedException('User not found');
      }

      // Generate a random password
      const newPassword = this.generateRandomPassword();

      // Hash the new password
      const hashedPassword = await bcrypt.hash(newPassword, 10);

      // Update user's password in the database
      await this.volunteerModel.findByIdAndUpdate(user._id, {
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
      const user = await this.volunteerModel.findOne({ Official_email: email });

      // Throw a NotFoundException if no user is found
      if (!user) {
        throw new NotFoundException('User not found');
      }

      // Hash the new password
      const hashedPassword = await bcrypt.hash(newPassword, 10);

      // Update the user's password directly in the database
      await this.volunteerModel.findByIdAndUpdate(user._id, {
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
