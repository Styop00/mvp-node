import { Injectable, UnauthorizedException } from '@nestjs/common';
import { PassportStrategy } from '@nestjs/passport';
import { ExtractJwt, Strategy } from 'passport-jwt';
import * as process from 'node:process';
import { UsersService } from '../../v5/users/users.service';
import { User } from '../../v5/users/users.model';

@Injectable()
export class JwtStrategy extends PassportStrategy(Strategy) {
  constructor(private userService: UsersService) {
    super({
      jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
      ignoreExpiration: false,
      secretOrKey: process.env.JWT_SECRET_KEY || 'SECRET',
    });
  }

  async validate(payload: any): Promise<User> {
    const user = await this.userService.findOne({ id: payload.sub?.id });
    if (!user) {
      throw new UnauthorizedException('User not found');
    }
    return user;
  }
}
