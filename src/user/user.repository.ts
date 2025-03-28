import { Injectable } from '@nestjs/common';
import { CreateUserDto } from './dto/createUser.dto';
import prisma from '../prisma';

@Injectable()
export class UserRepository {
    constructor() {}

    async create(data: CreateUserDto) {
        return await prisma.user.create({ data: data });
    }

    async findAll() {
        return await prisma.user.findMany();
    }

    async findOne(id: string) {
        return await prisma.user.findUnique({ where: { id } });
    }

    async delete(id: string) {
        return await prisma.user.delete({ where: { id } });
    }
}