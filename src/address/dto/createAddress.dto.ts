export class CreateAddressDto {
    accountId: string;
    street: string;
    zipcode: string;
    country: string;
    city: string;
    state: string;
    neighborhood: string;
    number: number;
    complement?: string;
}