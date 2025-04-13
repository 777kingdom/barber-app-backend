import { Controller, Post, Get, Body, Param, Put, Delete, HttpCode } from "@nestjs/common";
import { ProductService } from "./product.service";
import { CreateProductDto } from "./dto/createProduct.dto";

@Controller("/product")
export class ProductController {
    constructor(private readonly productService: ProductService) {}

    @Post()
    async create(@Body() data: CreateProductDto) {
        return await this.productService.create(data);
    }

    @Get()
    async findAll() {
        return await this.productService.findAll();
    }

    @Get(":id")
    async findOne(@Param("id") id: string) {
        return await this.productService.findOne(id);
    }
    
    @Delete(":id")
    @HttpCode(204)
    async delete(@Param("id") id: string) {
        return await this.productService.delete(id);
    }

    @Put(":id")
    async update(@Param("id") id: string, @Body() data: CreateProductDto) {
        return await this.productService.update(id, data);
    }
}