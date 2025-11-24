import { IsString, IsEmail } from 'class-validator';

export class CreateTeacherDto {
  @IsString()
  full_name: string;

  @IsEmail()
  email: string;
}
