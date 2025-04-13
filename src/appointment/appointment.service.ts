import { Injectable } from "@nestjs/common";
import { AppointmentRepository } from "./appointment.repository";
import { CreateAppointmentDto } from "./dto/createAppointment.dto";


@Injectable()
export class AppointmentService {
    constructor(private readonly appointmentRepository: AppointmentRepository) {}

    async create(data: CreateAppointmentDto) {
        return await this.appointmentRepository.create(data);
    }
    
    async findAll() {
        return await this.appointmentRepository.findAll();
    }

    async findOne(id: string) {
        return await this.appointmentRepository.findOne(id);
    }

    async delete(id: string) {
        return await this.appointmentRepository.delete(id);
    }

    async update(id: string, data: any) {
        return await this.appointmentRepository.update(id, data);
    }
}