import { Body, Controller, Get, HttpCode, HttpStatus, Post } from '@nestjs/common';
import { StripeService } from './stripe.service';
import { CreatePaymentIntentDto } from './dto/create-payment-intent.dto';

@Controller('/payment')
export class PaymentController {
    constructor(private readonly stripeService: StripeService) {}

    @Get('/get-publishable-key')
    @HttpCode(HttpStatus.OK)
    async getPublishableKey() {
        return { publishableKey: process.env.STRIPE_PUBLISHABLE_KEY };
    }

    @Post('/create-payment-intent')
    @HttpCode(HttpStatus.OK)
    async createPaymentIntent(@Body() dto: CreatePaymentIntentDto) {
        const paymentIntent = await this.stripeService.createPaymentIntent(dto.amount, dto.currency);
        return { clientSecret: paymentIntent.client_secret };
    }
}