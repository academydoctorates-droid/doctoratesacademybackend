import {
  Injectable,
  UnauthorizedException,
  ConflictException,
} from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { User } from './user.schema';
import * as bcrypt from 'bcrypt';
import { JwtService } from '@nestjs/jwt';
import { SignUpDto } from './dto/signup.dto';
import { LoginDto } from './dto/login.dto';

// import { UserUpdate } from 'src/dtos/userUpdate.dto';

@Injectable()
export class UserService {
  constructor(
    @InjectModel(User.name)
    private userModel: Model<User>,
    private jwtService: JwtService,
  ) {}

  async signUp(signUpDto: SignUpDto): Promise<{ token: string }> {
    try {
      const { email, password } = signUpDto;

      const hashedPassword = await bcrypt.hash(password, 10);

      const user = await this.userModel.create({
        email,
        password: hashedPassword,
      });
      console.log('_id-->', user._id);
      const token = this.jwtService.sign({ _id: user._id });

      return { token };
    } catch (error) {
      console.log(error);
      throw error;
    }
  }

  async login(loginDto: LoginDto): Promise<{ token: string }> {
    try {
      const { email, password } = loginDto;
      const user = await this.userModel.findOne({ email });

      if (!user) {
        throw new UnauthorizedException('Invalid email or password');
      }

      const isPasswordMatched = await bcrypt.compare(password, user.password);

      if (!isPasswordMatched) {
        throw new UnauthorizedException('Invalid email or password');
      }

      const token = this.jwtService.sign({ _id: user._id });

      return { token };
    } catch (error) {
      console.log(error);
      throw error;
    }
  }
  async getUser(id: string) {
    try {
      const user = await this.userModel.findById(id).exec();

      return user;
    } catch (error) {
      console.error(error);
      throw error;
    }
  }

  // async updateUser(userUpdate: UserUpdate, id: string) {
  //   try {
  //     const user = await this.userModel.findById(id).exec();
  //     if (user.email !== userUpdate.email) {
  //       const emailExists = await this.userModel.findOne({
  //         email: userUpdate.email,
  //       });
  //       if (emailExists) {
  //         throw new ConflictException('Email is already in use');
  //       }
  //     }
  //     const updatedFields: any = {};
  //     if (userUpdate.email) {
  //       updatedFields.email = userUpdate.email;
  //     }
  //     if (userUpdate.name) {
  //       updatedFields.name = userUpdate.name;
  //     }
  //     if (userUpdate.password) {
  //       const isPasswordMatched = await bcrypt.compare(
  //         userUpdate.password,
  //         user.password,
  //       );

  //       if (!isPasswordMatched) {
  //         throw new UnauthorizedException('Old password is incorrect');
  //       }
  //     }
  //     if (userUpdate.newPassword) {
  //       const hashedPassword = await bcrypt.hash(userUpdate.newPassword, 10);
  //       updatedFields.password = hashedPassword;
  //     }
  //     if (userUpdate.phone) {
  //       updatedFields.phone = userUpdate.phone;
  //     }

  //     const updatedUser = await this.userModel
  //       .findByIdAndUpdate(id, updatedFields, {
  //         new: true, // Return the updated document
  //         runValidators: true, // Run Mongoose validators
  //       })
  //       .exec();

  //     return updatedUser;
  //   } catch (error) {
  //     console.error(error);
  //     throw error;
  //   }
  // }

  // async googleLogin(signUpDto: SignUpDto) {
  //   const { name, email } = signUpDto;
  //   const checkedUser = await this.userModel.findOne({ email });
  //   const shortId = await this.createUserId();

  //   if (!checkedUser) {
  //     const user = await this.userModel.create({
  //       userId: shortId,
  //       name,
  //       phone: '',
  //       email,
  //       password: '',
  //       signinByGoogle: true,
  //     });
  //     const token = this.jwtService.sign({ _id: user._id });
  //     return { token };
  //   }
  //   if (checkedUser) {
  //     const token = this.jwtService.sign({ _id: checkedUser._id });

  //     return { token };
  //   }
  // }

  // async createUserId() {
  //   try {
  //     let userId;

  //     let reply;
  //     do {
  //       userId = String(Math.floor(1 + Math.random() * 999998)).padStart(
  //         6,
  //         '0',
  //       );
  //       reply = await this.userModel.findOne({ userId }).exec();
  //     } while (reply);

  //     return userId;
  //   } catch (error) {
  //     console.error(error);
  //     throw error;
  //   }
  // }
  async resetPassword(email: string, newPassword: string): Promise<void> {
    try {
      // Find user by email
      const user = await this.userModel.findOne({ email });

      if (!user) {
        throw new UnauthorizedException('User not found');
      }

      // Hash the new password
      const hashedPassword = await bcrypt.hash(newPassword, 10);

      // Update user's password in the database
      await this.userModel.findByIdAndUpdate(user._id, { password: hashedPassword });

      // You may choose to send a confirmation email to the user

    } catch (error) {
      console.error(error);
      throw error;
    }
  }
}
