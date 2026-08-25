import {Body,Controller,Get,Post } from '@nestjs/common';
import { EmployeesService } from './employees.service';
import { CreateEmployeeDto } from './dto/create-employee.dto';
import { UseGuards } from '@nestjs/common';
import { MaintenanceGuard } from 'src/auth/guards/maintainance.guards';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { UseInterceptors } from '@nestjs/common';
import { LoggingInterceptor } from 'src/interceptors/logging.interceptors';
import { RolesGuard } from '../auth/guards/roles.guard';

import { Roles } from '../auth/decorators/roles.decorators';
@UseInterceptors(LoggingInterceptor)
@Controller('employees')
export class EmployeesController {
     constructor(
        private readonly employeesService: EmployeesService,
    ) { }
    @Post()
    @UseGuards(MaintenanceGuard,JwtAuthGuard,RolesGuard)
    @Roles("admin")
    async addEmployee(
        @Body() body: CreateEmployeeDto
    ) {
        return await this.employeesService.addEmployee(body);
    }
    @Get()
    @UseGuards(MaintenanceGuard,JwtAuthGuard,RolesGuard)
    @Roles('admin')
    async getEmployees(){
        return await this.employeesService.getEmployees()
    }

}
