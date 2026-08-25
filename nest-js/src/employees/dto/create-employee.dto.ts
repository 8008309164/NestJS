import {
  IsString,
  IsNotEmpty,
  IsEmail,
  IsNumber,Min
} from 'class-validator';

export class CreateEmployeeDto {

  @IsString()
  @IsNotEmpty()
  firstName!: string;

  @IsString()
  @IsNotEmpty()
  lastName!: string;

  @IsEmail()
  @IsNotEmpty()
  email!: string;

  @IsNumber()
@Min(1)
salary!: number;

  @IsString()
  @IsNotEmpty()
  department!: string;
}