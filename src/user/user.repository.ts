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
        return await prisma.account.findMany({
            include: {
                address: true,
            },
        });
    }

    async findAllByType(accountType: string) {
        return await prisma.account.findMany({
            where: { accountType },
            include: {
                address: true,
            },
        });
    }

    async findOne(id: string) {
        return await prisma.account.findUnique({
            where: { id },
            include: {
                address: true,
            },
        });
    }

    async findOneByEmail(email: string) {
        return await prisma.account.findUnique({
            where: { email },
            include: {
                address: true,
            },
        });
    }

    async delete(id: string) {
        return await prisma.account.delete({ where: { id } });
    }

    async update(id: string, data: any) {
        return await prisma.account.update({ where: { id }, data: data });
    }
}