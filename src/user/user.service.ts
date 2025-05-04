import { Injectable, NotFoundException } from '@nestjs/common';
import { UserRepository } from './user.repository';
import { CreateUserDto } from './dto/createUser.dto';
import { hash } from 'bcrypt';

@Injectable()
export class UserService {
    constructor(private readonly userRepository: UserRepository) {}

    private generateBarberCode(): string {
        const letters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
        const numbers = '0123456789';
        let code = '';
        
        for (let i = 0; i < 4; i++) {
            code += letters.charAt(Math.floor(Math.random() * letters.length));
        }
        for (let i = 0; i < 3; i++) {
            code += numbers.charAt(Math.floor(Math.random() * numbers.length));
        }
        for (let i = 0; i < 2; i++) {
            code += letters.charAt(Math.floor(Math.random() * letters.length));
        }
        
        return code;
    }

    async create(data: CreateUserDto) {
        data.password = await hash(data.password, 12);
        
        if (data.accountType === "Barbearia") {
            data.code = this.generateBarberCode();
        }
        
        return await this.userRepository.create(data);
    }

    async findAll() {
        return await this.userRepository.findAll();
    }

    async findOne(id: string) {
        const user = await this.userRepository.findOne(id);

        if(user === null) {
            throw new NotFoundException(`Usuário com o ID ${id} não encontrado`);
        }
        return user;
    }

    async findOneByEmail(email: string) {
        const user = await this.userRepository.findOneByEmail(email);

        if(user === null) {
            throw new NotFoundException(`Usuário com o email ${email} não encontrado`);
        }
        return user;
    }

    async findAllByType(type: string) {
        return await this.userRepository.findAllByType(type);
    }

    async delete(id: string) {
        const user = await this.userRepository.findOne(id);

        if(user === null) {
            throw new NotFoundException(`Usuário com o ID ${id} não encontrado`);
        }
        return await this.userRepository.delete(id);
    }

    async update(id: string, data: any) {
        const user = await this.userRepository.findOne(id);

        if(user === null) {
            throw new NotFoundException(`Usuário com o ID ${id} não encontrado`);
        }
        return await this.userRepository.update(id, data);
    }
}