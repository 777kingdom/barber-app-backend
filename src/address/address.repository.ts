import { Injectable } from "@nestjs/common";
import { CreateAddressDto } from "./dto/createAddress.dto";
import prisma from "src/prisma";

@Injectable()
export class AddressRepository {
    constructor() {}

    async create(data: CreateAddressDto) {
        return await prisma.address.create({ data: data });
    }

    async findAll() {
        return await prisma.address.findMany();
    }

    async findOne(id: string) {
        return await prisma.address.findUnique({ where: { id } });
    }

    async delete(id: string) {
        return await prisma.address.delete({ where: { id } });
    }

    async update(id: string, data: any) {
        return await prisma.address.update({ where: { id }, data: data });
    }
}