import { Injectable } from '@nestjs/common';
import { connectDB } from '../../config/db';
import { CreateEmployeeDto } from '../dto/create-employee.dto';

@Injectable()
export class EmployeesRepository {
    
  async addEmployee(employee:CreateEmployeeDto) {

    const pool = await connectDB();

    const result = await pool
      .request()
      .input('FirstName', employee.firstName)
      .input('LastName', employee.lastName)
      .input('Email', employee.email)
      .input('Salary', employee.salary)
      .input('Department', employee.department)
      .execute('sp_AddEmployee');

    return {
      success: true,
      message: 'Employee Added Successfully',
      data: result.recordset,
    };
  }
  async getEmployees(){
    const pool = await connectDB()
    const result = await pool.request()
    .execute('sp_GetEmployees')
        return result.recordset;


  }
 

  }
