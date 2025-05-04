import { Injectable, InternalServerErrorException, Logger } from '@nestjs/common';
import { AddressRepository } from "./address.repository";
import { CreateAddressDto } from "./dto/createAddress.dto";
import axios, { HttpService } from '@nestjs/axios';
import { UserRepository } from '../user/user.repository';
import { lastValueFrom } from 'rxjs';

@Injectable()
export class AddressService {
    constructor(
        private readonly addressRepository: AddressRepository,
        private readonly userRepository: UserRepository,
        private readonly httpService: HttpService
    ) {}

    async create(data: CreateAddressDto) {
        return this.addressRepository.create(data);
    }

    async findAll() {
        return this.addressRepository.findAll();
    }

    async findOne(id: string) {
        return this.addressRepository.findOne(id);
    }

    async delete(id: string) {
        return this.addressRepository.delete(id);
    }

    async update(id: string, data: any) {
        return this.addressRepository.update(id, data);
    }

    async calculateUserDistanceFromBarberShops(country: string, zipcode: string) {
        try {
            const barberShops = await this.userRepository.findAllByType("Barbearia");

            if (barberShops.length > 0) {
                const zipcodes = (barberShops.map(
                    (barberShop) => barberShop.address?.zipcode
                ).filter(Boolean) as string[]).join(",");

                if(zipcodes) {
                    const response = await lastValueFrom(this.httpService.get(
                        `${process.env.ZIPCODE_API_URL}/api/v1/distance?apikey=${process.env.ZIPCODE_KEY}&code=${zipcode}&compare=${zipcodes}&country=${country}`
                    ));

                    const distancesResult = response.data.results;

                    const barberShopsWithDistance = barberShops.map((barber) => {
                        const distance = barber.address?.zipcode ? distancesResult[barber.address.zipcode] : null;
                        return { ...barber, distance };
                    });

                    barberShopsWithDistance.sort((a, b) => (a.distance === null ? Infinity : a.distance) - (b.distance === null ? Infinity : b.distance));
                    return barberShopsWithDistance;
                }
                else {
                    return barberShops.map(barber => ({ ...barber, distance: null }));
                }
            }
            return [];
        }
        catch (error) {
            throw new InternalServerErrorException(error);
        }
    }
}