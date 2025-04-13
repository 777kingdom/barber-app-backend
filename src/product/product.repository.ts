import { Injectable } from "@nestjs/common";
import { CreateProductDto } from "./dto/createProduct.dto";
import prisma from "../prisma";

@Injectable()
export class ProductRepository {
    constructor() {}

    async create(data: CreateProductDto) {
        return await prisma.product.create({ data: data });
    }

    async findAll() {
        return await prisma.product.findMany();
    }

    async findOne(id: string) {
        return await prisma.product.findUnique({ where: { id } });
    }

    async delete(id: string) {
        return await prisma.product.delete({ where: { id } });
    }

    async update(id: string, data: any) {
        return await prisma.product.update({ where: { id }, data: data });
    }
}