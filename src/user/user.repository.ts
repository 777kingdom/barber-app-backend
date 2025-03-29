import { Injectable } from '@nestjs/common';
import { CreateUserDto } from './dto/createUser.dto';
import prisma from '../prisma';

@Injectable()
export class UserRepository {
    constructor() {}

    async create(data: CreateUserDto) {
        return await prisma.account.create({ data: data });
    }

    async findAll() {
        return await prisma.account.findMany();
    }

    async findOne(id: string) {
        return await prisma.account.findUnique({ where: { id } });
    }

    async findOneByEmail(email: string) {
        return await prisma.account.findUnique({ where: { email } });
    }

    async delete(id: string) {
        return await prisma.account.delete({ where: { id } });
    }
}