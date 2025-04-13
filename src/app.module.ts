import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { UserModule } from './user/user.module';
import { AuthModule } from './auth/auth.module';
import { ProductModule } from './product/product.module';
import { AppointmentModule } from './appointment/appointment.module';
import { StatementModule } from './statement/statement.module';

@Module({
    imports: [
        AuthModule, 
        UserModule, 
        ProductModule, 
        AppointmentModule, 
        StatementModule
    ],
    controllers: [AppController],
    providers: [],
})
export class AppModule {}
