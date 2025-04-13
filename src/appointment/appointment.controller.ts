import { Controller, Post, Body, Get, Delete, Param, Put, HttpCode } from "@nestjs/common";
import { AppointmentService } from "./appointment.service";
import { CreateAppointmentDto } from "./dto/createAppointment.dto";

@Controller("/appointment")
export class AppointmentController {
    constructor(private readonly appointmentService: AppointmentService) {}

    @Post()
    async create(@Body() data: CreateAppointmentDto) {
        return await this.appointmentService.create(data);
    }

    @Get()
    async findAll() {
        return await this.appointmentService.findAll();
    }
    
    @Get(":id")
    async findOne(@Param("id") id: string) {
        return await this.appointmentService.findOne(id);
    }
    
    @Delete(":id")
    @HttpCode(204)
    async delete(@Param("id") id: string) {
        return await this.appointmentService.delete(id);
    }

    @Put(":id")
    async update(@Param("id") id: string, @Body() data: any) {
        return await this.appointmentService.update(id, data);
    }
}