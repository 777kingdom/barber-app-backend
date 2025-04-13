import { Controller, Post, Body, Get, Param, Delete } from "@nestjs/common";
import { StatementService } from "./statement.service";
import { CreateStatementDto } from "./dto/createStatement.dto";

@Controller("/statement")
export class StatementController {
    constructor(private readonly statementService: StatementService) {}

    @Post()
    async create(@Body() data: CreateStatementDto) {
        return await this.statementService.create(data);
    }

    @Get()
    async findAll() {
        return await this.statementService.findAll();
    }

    @Get(":id")
    async findOne(@Param("id") id: string) {
        return await this.statementService.findOne(id);
    }
    
    @Delete(":id")
    async delete(@Param("id") id: string) {
        return await this.statementService.delete(id);
    }
}