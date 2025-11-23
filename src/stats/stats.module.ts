import { Module } from '@nestjs/common';
import { StatsService } from './stats.service';
import { StatsController } from './stats.controller';
import { StudentsModule } from '../students/students.module';
import { GroupsModule } from '../groups/groups.module';
import { PaymentsModule } from '../payments/payments.module';
import { AttendanceModule } from '../attendance/attendance.module';

@Module({
  imports: [
    StudentsModule,
    GroupsModule,
    PaymentsModule,
    AttendanceModule,
  ],
  controllers: [StatsController],
  providers: [StatsService],
})
export class StatsModule {}

