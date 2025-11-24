import { TypeOrmModuleOptions } from '@nestjs/typeorm';

import { Student } from '../students/student.entity';
import { Group } from '../groups/group.entity';
import { Payment } from '../payments/payment.entity';
import { Attendance } from '../attendance/attendance.entity';
import { User } from 'src/users/entities/user.entity';
import { Teacher } from 'src/teacher/entities/teacher.entity'; 

export const ormConfig: TypeOrmModuleOptions = {
  type: 'postgres',
  host: process.env.DB_HOST || 'localhost',
  port: Number(process.env.DB_PORT) || 5432,
  username: process.env.DB_USERNAME || 'postgres',
  password: process.env.DB_PASSWORD || '1111',
  database: process.env.DB_NAME || 'imtihon',
  entities: [User, Student, Group, Payment, Attendance, Teacher], 
  synchronize: true,
};

