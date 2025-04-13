import { Injectable } from "@nestjs/common";
import { StatementRepository } from "./statement.repository";
import { CreateStatementDto } from "./dto/createStatement.dto";


@Injectable()
export class StatementService {
    constructor(private readonly statementRepository: StatementRepository) {}

    async create(data: CreateStatementDto) {
        return await this.statementRepository.create(data);
    }
    
    async findAll() {
        return await this.statementRepository.findAll();
    }

    async findOne(id: string) {
        return await this.statementRepository.findOne(id);
    }

    async update(id: string, data: CreateStatementDto) {
        return await this.statementRepository.update(id, data);
    }
    
    async delete(id: string) {
        return await this.statementRepository.delete(id);
    }
}