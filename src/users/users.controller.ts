import {
  Body,
  Controller,
  Patch,
  Post,
  UseGuards,
  Get,
  Req,
  NotFoundException,
  Param,
} from '@nestjs/common';
import { UserService } from './users.service';

import { AuthGuard } from '@nestjs/passport';
import { SignUpDto } from './dto/signup.dto';
import { LoginDto } from './dto/login.dto';
import { ResetPasswordDto } from './dto/resetPassword.dto';

@Controller('user')
export class UserController {
  constructor(private authService: UserService) {}

  @Post('/signup')
  signUp(@Body() signUpDto: SignUpDto): Promise<{ token: string }> {
    try {
      return this.authService.signUp(signUpDto);
    } catch (error) {
      console.log(error);
      throw error;
    }
  }

  @Post('/login')
  login(@Body() loginDto: LoginDto): Promise<{ token: string }> {
    try {
      return this.authService.login(loginDto);
    } catch (error) {
      console.log(error);
      throw error;
    }
  }

  @Post('/reset-password')
  async resetPassword(@Body() resetPasswordDto: ResetPasswordDto): Promise<void> {
    await this.authService.resetPassword(resetPasswordDto.email, resetPasswordDto.newPassword);
  }

  // @Patch()
  // @UseGuards(AuthGuard())
  // async userUpdate(@Body() userUpdate: UserUpdate, @Req() req) {
  //   try {
  //     const repy = await this.authService.updateUser(userUpdate, req.user._id);

  //     return repy;
  //   } catch (error) {
  //     console.log(error);
  //     throw error;
  //   }
  // }

  @Get(':id')
  @UseGuards(AuthGuard())
  async getUser(@Param('id') id: string) {
    try {
      const user = await this.authService.getUser(id);

      if (!user) {
        throw new NotFoundException(`User with ID ${id} not found`);
      }
      return user;
    } catch (error) {
      console.log(error);
      throw error;
    }
  }
}
