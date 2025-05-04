import { Injectable } from "@nestjs/common";
import { CreateStockDto } from "./dto/createStock.dto";
import prisma from "src/prisma";

@Injectable()
export class StockRepository {
    constructor() {}

    async create(stock: CreateStockDto) {
        return await prisma.stock.create({ data: stock });
    }

    async findAll() {
        return await prisma.stock.findMany();
    }

    async findOne(id: string) {
        return await prisma.stock.findUnique({ where: { id } });
    }

    async update(id: string, data: any) {
        return await prisma.stock.update({ where: { id }, data: data });
    }

    async delete(id: string) {
        return await prisma.stock.delete({ where: { id } });
    }
}