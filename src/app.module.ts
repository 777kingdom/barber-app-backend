import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { UserModule } from './user/user.module';
import { AuthModule } from './auth/auth.module';
import { ProductModule } from './product/product.module';
import { AppointmentModule } from './appointment/appointment.module';
import { StatementModule } from './statement/statement.module';
import { StockModule } from './stock/stock.module';
import { AddressModule } from './address/address.module';
import { ConfigModule } from '@nestjs/config';
import { StripeModule } from './stripe/stripe.module';
import { FilesModule } from './files/files.module';

@Module({
    imports: [
        ConfigModule.forRoot({
            isGlobal: true,
        }),
        StripeModule,
        FilesModule,
        AuthModule, 
        UserModule, 
        ProductModule, 
        AppointmentModule,
        StatementModule,
        StockModule,
        AddressModule,
    ],
    controllers: [AppController],
    providers: [],
})
export class AppModule {}
