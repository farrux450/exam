import { IsNumber, IsDateString, IsOptional, IsString } from 'class-validator';

export class CreatePaymentDto {
  @IsNumber()
  studentId: number;

  @IsNumber()
  amount: number;

  @IsDateString()
  paymentDate: string;

  @IsOptional()
  @IsString()
  status?: string; 
}
