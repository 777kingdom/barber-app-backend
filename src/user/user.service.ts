import { Injectable, NotFoundException } from '@nestjs/common';
import { UserRepository } from './user.repository';
import { CreateUserDto } from './dto/createUser.dto';
import { hash } from 'bcrypt';

@Injectable()
export class UserService {
    constructor(private readonly userRepository: UserRepository) {}

    async create(data: CreateUserDto) {
        data.password = await hash(data.password, 12);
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

    async delete(id: string) {
        const user = await this.userRepository.findOne(id);

        if(user === null) {
            throw new NotFoundException(`Usuário com o ID ${id} não encontrado`);
        }
        return await this.userRepository.delete(id);
    }
}