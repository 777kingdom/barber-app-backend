import { Injectable } from "@nestjs/common";
import { StockRepository } from "./stock.repository";
import { CreateStockDto } from "./dto/createStock.dto";

@Injectable()
export class StockService {
    constructor(private readonly stockRepository: StockRepository) {}

    async create(stock: CreateStockDto) {
        return this.stockRepository.create(stock);
    }
    
    async findAll() {
        return this.stockRepository.findAll();
    }

    async findOne(id: string) {
        return this.stockRepository.findOne(id);
    }

    async update(id: string, data: any) {
        return this.stockRepository.update(id, data);
    }

    async delete(id: string) {
        return this.stockRepository.delete(id);
    }
}