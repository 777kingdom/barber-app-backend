import { Injectable } from "@nestjs/common";
import { ProductRepository } from "./product.repository";
import { CreateProductDto } from "./dto/createProduct.dto";

@Injectable()
export class ProductService {
    constructor(private readonly productRepository: ProductRepository) {}

    async create(data: CreateProductDto) {
        return await this.productRepository.create(data);
    }

    async findAll() {
        return await this.productRepository.findAll();
    }

    async findOne(id: string) {
        return await this.productRepository.findOne(id);
    }

    async delete(id: string) {
        return await this.productRepository.delete(id);
    }
    
    async update(id: string, data: any) {
        return await this.productRepository.update(id, data);
    }
}