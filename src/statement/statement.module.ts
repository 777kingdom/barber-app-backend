import { Module } from "@nestjs/common";
import { StatementController } from "./statement.controller";
import { StatementService } from "./statement.service";
import { StatementRepository } from "./statement.repository";

@Module({
    controllers: [StatementController],
    providers: [StatementService, StatementRepository],
    exports: [StatementService, StatementRepository],
})
export class StatementModule {}