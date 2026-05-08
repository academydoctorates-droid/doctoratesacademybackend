import { Injectable, UnauthorizedException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { PassportStrategy } from '@nestjs/passport';
import { Model } from 'mongoose';
import { Strategy, ExtractJwt } from 'passport-jwt';
import { Member } from 'src/members/entities/member.entity';

@Injectable()
export class JwtStrategy1 extends PassportStrategy(Strategy, 'jwt2') {
  constructor(
    @InjectModel(Member.name)
    private MemberModel: Model<Member>,
  ) {
    super({
      jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
      ignoreExpiration: false,
      secretOrKey: 'secret32',
    });
  }

  async validate(payload) {
    const { _id } = payload;
    const user = await this.MemberModel.findById(_id);
    if (!user) {
      throw new UnauthorizedException('Login first to access this endpoint.');
    }
    return user;
  }
}
