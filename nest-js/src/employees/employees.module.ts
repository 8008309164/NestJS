import { Module } from '@nestjs/common';
import { EmployeesController } from './employees.controller';
import { EmployeesService } from './employees.service';
import { EmployeesRepository } from './repository/employee.Repository';

@Module({
  controllers: [EmployeesController],
  providers: [
    EmployeesService,
    EmployeesRepository,
  ],
})
export class EmployeesModule {}