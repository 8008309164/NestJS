import { Injectable } from '@nestjs/common';
import { EmployeesRepository } from './repository/employee.Repository';
import { CreateEmployeeDto } from './dto/create-employee.dto';

@Injectable()
export class EmployeesService {
     constructor(
        private readonly employeesRepository: EmployeesRepository,
    ) { }
    async addEmployee(employee:CreateEmployeeDto ) {
        return await this.employeesRepository.addEmployee(employee);
    }
     async getEmployees() {
        return await this.employeesRepository.getEmployees();
    }
}
