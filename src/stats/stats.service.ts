import { Injectable } from '@nestjs/common';
import { StudentsService } from '../students/students.service';
import { GroupsService } from '../groups/groups.service';
import { PaymentsService } from '../payments/payments.service';
import { AttendanceService } from '../attendance/attendance.service';

@Injectable()
export class StatsService {
  constructor(
    private readonly studentsService: StudentsService,
    private readonly groupsService: GroupsService,
    private readonly paymentsService: PaymentsService,
    private readonly attendanceService: AttendanceService,
  ) {}

  async getStats() {
    const totalStudents = (await this.studentsService.findAll()).length;
    const totalGroups = (await this.groupsService.findAll()).length;
    const allPayments = await this.paymentsService.findAll();
    const totalPayments = allPayments.reduce((sum, p) => sum + Number(p.amount), 0);
    const totalAttendance = (await this.attendanceService.findAll()).length;
    const presentAttendance = (await this.attendanceService.findAll()).filter(a => a.isPresent).length;

    return {
      totalStudents,
      totalGroups,
      totalPayments,
      totalAttendance,
      presentAttendance,
    };
  }
}
