import { Module } from '@nestjs/common';
import { AddressRepository } from "./address.repository";
import { AddressService } from "./address.service";
import { AddressController } from "./address.controller";
import { UserRepository } from '../user/user.repository';
import { HttpModule } from '@nestjs/axios';

@Module({
    imports: [HttpModule],
    providers: [AddressRepository, AddressService, UserRepository],
    controllers: [AddressController],
    exports: [AddressRepository, AddressService]
})
export class AddressModule {}