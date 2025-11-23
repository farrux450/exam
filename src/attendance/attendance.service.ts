// src/attendance/attendance.service.ts
import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Attendance } from './attendance.entity';
import { StudentsService } from '../students/students.service';
import { CreateAttendanceDto } from './dto/create.attendance.dto';
import { UpdateAttendanceDto } from './dto/update.attendance.dto';

@Injectable()
export class AttendanceService {
  constructor(
    @InjectRepository(Attendance)
    private readonly attendanceRepository: Repository<Attendance>,
    private readonly studentsService: StudentsService,
  ) {}

  async create(createAttendanceDto: CreateAttendanceDto): Promise<Attendance> {
    const student = await this.studentsService.findOne(createAttendanceDto.studentId);
    const attendance = this.attendanceRepository.create({
      student,
      date: createAttendanceDto.date,
      isPresent: createAttendanceDto.isPresent,
    });
    return this.attendanceRepository.save(attendance);
  }

  async findAll(): Promise<Attendance[]> {
    return this.attendanceRepository.find({ relations: ['student'] });
  }

  async findOne(id: number): Promise<Attendance> {
    const attendance = await this.attendanceRepository.findOne({
      where: { id },
      relations: ['student'],
    });
    if (!attendance) throw new NotFoundException('Attendance not found');
    return attendance;
  }

  async update(id: number, updateAttendanceDto: UpdateAttendanceDto): Promise<Attendance> {
    const attendance = await this.findOne(id);
    if (updateAttendanceDto.studentId) {
      attendance.student = await this.studentsService.findOne(updateAttendanceDto.studentId);
    }
    if (updateAttendanceDto.date) attendance.date = updateAttendanceDto.date;
    if (updateAttendanceDto.isPresent !== undefined) attendance.isPresent = updateAttendanceDto.isPresent;
    return this.attendanceRepository.save(attendance);
  }

  async remove(id: number): Promise<void> {
    const attendance = await this.findOne(id);
    await this.attendanceRepository.remove(attendance);
  }
}
