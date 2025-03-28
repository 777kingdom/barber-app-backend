import { Injectable } from '@nestjs/common';
import { UserRepository } from './user.repository';
import { CreateUserDto } from './dto/createUser.dto';

@Injectable()
export class UserService {
    constructor(private readonly userRepository: UserRepository) {}

    async create(data: CreateUserDto) {
        return await this.userRepository.create(data);
    }

    async findAll() {
        return await this.userRepository.findAll();
    }

    async findOne(id: string) {
        return await this.userRepository.findOne(id);
    }

    async delete(id: string) {
        return await this.userRepository.delete(id);
    }
}