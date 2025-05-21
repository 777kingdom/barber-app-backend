import { Injectable } from '@nestjs/common';
import { Stripe } from 'stripe';
import { ConfigService } from '@nestjs/config';

@Injectable()
export class StripeService {
    private stripe: Stripe;

    constructor(private readonly configService: ConfigService) {
        const stripeKey = this.configService.get<string>('STRIPE_SECRET_KEY');
        if(!stripeKey) {
            return;
        }
        this.stripe = new Stripe(stripeKey);
    }

    async createPaymentIntent(amount: number, currency: string) {
        try {
            return await this.stripe.paymentIntents.create({
                amount,
                currency,
                automatic_payment_methods: {
                    enabled: true,
                },
            });
        } catch (error) {
            console.error('Erro ao criar Payment Intent:', error);
            throw new Error(error);
        }
    }
}