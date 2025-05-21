import { Module } from '@nestjs/common';
import { StripeService } from './stripe.service';
import { PaymentController } from './stripe.controller';

@Module({
    controllers: [PaymentController],
    providers: [StripeService],
    exports: [StripeService],
})
export class StripeModule {}