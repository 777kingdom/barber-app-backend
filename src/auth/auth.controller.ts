import { Body, Controller, Post } from '@nestjs/common';
import { AuthService } from './auth.service';
import { CreateUserDto } from '../user/dto/createUser.dto';
import { ValidateUserDto } from '../user/dto/validateUser.dto';

@Controller("/auth")
export class AuthController {
    constructor(private readonly authService: AuthService) {}

    @Post("/login")
    async login(@Body() req: ValidateUserDto) {
        return await this.authService.validate(req.email, req.password);
    }

    @Post("/register")
    async register(@Body() user: CreateUserDto) {
        return await this.authService.register(user);
    }
}