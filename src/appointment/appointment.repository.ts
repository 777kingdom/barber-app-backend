import { Injectable } from "@nestjs/common";
import { CreateAppointmentDto } from "./dto/createAppointment.dto";
import prisma from "src/prisma";

@Injectable()
export class AppointmentRepository {
    constructor() {}

    async create(data: CreateAppointmentDto) {
        return await prisma.appointment.create({ data: data });
    }

    async findAll() {
        return await prisma.appointment.findMany();
    }

    async findOne(id: string) {
        return await prisma.appointment.findUnique({ where: { id } });
    }

    async delete(id: string) {
        return await prisma.appointment.delete({ where: { id } });
    }

    async update(id: string, data: any) {
        return await prisma.appointment.update({ where: { id }, data: data });
    }
}