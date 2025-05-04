import { Body, Controller, Delete, Get, Param, Post, Put } from "@nestjs/common";
import { AddressService } from "./address.service";
import { CreateAddressDto } from "./dto/createAddress.dto";
import { CalculateAddressDto } from './dto/calculateAddress.dto';

@Controller("/address")
export class AddressController {
    constructor(private readonly addressService: AddressService) {}

    @Post()
    async create(@Body() data: CreateAddressDto) {
        return this.addressService.create(data);
    }

    @Get()
    async findAll() {
        return this.addressService.findAll();
    }

    @Get(":id")
    async findOne(@Param("id") id: string) {
        return this.addressService.findOne(id);
    }

    @Delete(":id")
    async delete(@Param("id") id: string) {
        return this.addressService.delete(id);
    }

    @Put(":id")
    async update(@Param("id") id: string, @Body() data: any) {
        return this.addressService.update(id, data);
    }

    @Get("/distance-from-barbershops")
    async calculateDistanceFromBarberShops(@Body() data: CalculateAddressDto) {
        return this.addressService.calculateUserDistanceFromBarberShops(data.country, data.zipcode);
    }
}