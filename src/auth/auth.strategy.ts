import { Injectable, UnauthorizedException } from '@nestjs/common';
import { PassportStrategy } from '@nestjs/passport';
import { ExtractJwt, Strategy, StrategyOptions } from 'passport-jwt';
import { UserService } from '../user/user.service';

@Injectable()
export class AuthStrategy extends PassportStrategy(Strategy) {
    constructor(private readonly userService: UserService) {
        super({
            jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
            ignoreExpiration: true,
            secretOrKey: process.env.JWT_SECRET_KEY!
        });
    }

    async validate(payload: any) {
        const user = await this.userService.findOne(payload.sub);

        if (!user) {
            throw new UnauthorizedException();
        }

        return user;
    }
}