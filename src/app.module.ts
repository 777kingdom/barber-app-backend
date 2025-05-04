import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { UserModule } from './user/user.module';
import { AuthModule } from './auth/auth.module';
import { ProductModule } from './product/product.module';
import { AppointmentModule } from './appointment/appointment.module';
import { StatementModule } from './statement/statement.module';
import { StockModule } from './stock/stock.module';
import { AddressModule } from './address/address.module';

@Module({
    imports: [
        AuthModule, 
        UserModule, 
        ProductModule, 
        AppointmentModule, 
        StatementModule,
        StockModule,
        AddressModule
    ],
    controllers: [AppController],
    providers: [],
})
export class AppModule {}
