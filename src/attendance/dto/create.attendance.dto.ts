import { IsDateString, IsBoolean, IsNumber } from 'class-validator';

export class CreateAttendanceDto {
  @IsNumber()
  studentId: number;

  @IsDateString()
  date: string;

  @IsBoolean()
  isPresent: boolean;
}
