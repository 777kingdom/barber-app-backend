import { Injectable } from "@nestjs/common";
import prisma from "src/prisma";
import { CreateStatementDto } from "./dto/createStatement.dto";

@Injectable()
export class StatementRepository {
    constructor() {}

    async create(data: CreateStatementDto) {
        return await prisma.statement.create({ data: data });
    }

    async findAll() {
        return await prisma.statement.findMany();
    }

    async findOne(id: string) {
        return await prisma.statement.findUnique({ where: { id } });
    }

    async update(id: string, data: CreateStatementDto) {
        return await prisma.statement.update({ where: { id }, data: data });
    }

    async delete(id: string) {
        return await prisma.statement.delete({ where: { id } });
    }
}