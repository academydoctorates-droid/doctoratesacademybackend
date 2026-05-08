import { Injectable, UnauthorizedException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { PassportStrategy } from '@nestjs/passport';
import { Model } from 'mongoose';
import { Strategy, ExtractJwt } from 'passport-jwt';
import { Member } from 'src/members/entities/member.entity';
import { User } from 'src/users/user.schema';
import { Volunteer } from 'src/volunteer/entities/volunteer.entity';

@Injectable()
export class JwtStrategy extends PassportStrategy(Strategy) {
  constructor(
    @InjectModel(User.name)
    private userModel: Model<User>,
    @InjectModel(Member.name)
    private memberModel: Model<Member>,
    @InjectModel(Volunteer.name)
    private volunteerModel: Model<Volunteer>,

  ) {
    super({
      jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
      ignoreExpiration: false,
      secretOrKey: 'secret32',
    });
  }

  async validate(payload) {
    const { _id } = payload;

    let user = await this.userModel.findById(_id);
    if (!user) {
      user = await this.memberModel.findById(_id);
    }
    if (!user) {
        user = await this.volunteerModel.findById(_id)
    }if(!user){
      throw new UnauthorizedException('Login first to access this endpoint.');
    }
    return user;
  }
}
