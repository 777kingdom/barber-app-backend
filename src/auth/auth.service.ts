import { Injectable, UnauthorizedException } from '@nestjs/common';
import { UserService } from '../user/user.service';
import { JwtService } from '@nestjs/jwt';
import { compare } from 'bcrypt';
import { CreateUserDto } from '../user/dto/createUser.dto';

@Injectable()
export class AuthService {
    constructor(
        private readonly userService: UserService,
        private readonly jwtService: JwtService,
    ) {}

    async authenticate(user: any) {
        const payload = { sub: user.id, email: user.email };

        return {
            ...user,
            token: this.jwtService.sign(payload),
        };
    }

    async register(user: CreateUserDto) {
        const response = await this.userService.create(user);

        if(response) {
            return this.authenticate(response);
        }
    }

    async validate(email: string, password: string) {
        const user = await this.userService.findOneByEmail(email);

        if(user) {
            const isPasswordValid = await compare(password, user.password);

            if(!isPasswordValid) {
                throw new UnauthorizedException("Senha incorreta ou email inválido. Cheque os dados novamente.");
            }
            return this.authenticate(user);
        }
    }
}