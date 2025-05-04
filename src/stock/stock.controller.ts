import { Controller, Post, Body, Get, Param, Delete, Put } from "@nestjs/common";
import { StockService } from "./stock.service";
import { CreateStockDto } from "./dto/createStock.dto";

@Controller("/stock")
export class StockController {
    constructor(private readonly stockService: StockService) {}

    @Post()
    async create(@Body() stock: CreateStockDto) {
        return this.stockService.create(stock);
    }

    @Get()
    async findAll() {
        return this.stockService.findAll();
    }

    @Get(":id")
    async findOne(@Param("id") id: string) {
        return this.stockService.findOne(id);
    }

    @Put(":id")
    async update(@Param("id") id: string, @Body() data: any) {
        return this.stockService.update(id, data);
    }

    @Delete(":id")
    async delete(@Param("id") id: string) {
        return this.stockService.delete(id);
    }
}