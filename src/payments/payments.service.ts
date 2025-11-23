// src/payments/payments.service.ts
import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Payment } from './payment.entity';
import { StudentsService } from '../students/students.service';
import { CreatePaymentDto } from './dto/create.payments.dto';
import { UpdatePaymentDto } from './dto/update.payments.dto';

@Injectable()
export class PaymentsService {
  constructor(
    @InjectRepository(Payment)
    private readonly paymentRepository: Repository<Payment>,
    private readonly studentsService: StudentsService,
  ) {}

  async create(createPaymentDto: CreatePaymentDto): Promise<Payment> {
    const student = await this.studentsService.findOne(createPaymentDto.studentId);
    const payment = this.paymentRepository.create({
      student,
      amount: createPaymentDto.amount,
      paymentDate: createPaymentDto.paymentDate,
      status: createPaymentDto.status || 'pending',
    });
    return this.paymentRepository.save(payment);
  }

  async findAll(): Promise<Payment[]> {
    return this.paymentRepository.find({ relations: ['student'] });
  }

  async findOne(id: number): Promise<Payment> {
    const payment = await this.paymentRepository.findOne({ 
      where: { id }, 
      relations: ['student'] 
    });
    if (!payment) throw new NotFoundException('Payment not found');
    return payment;
  }

  async update(id: number, updatePaymentDto: UpdatePaymentDto): Promise<Payment> {
    const payment = await this.findOne(id);
    if (updatePaymentDto.studentId) {
      payment.student = await this.studentsService.findOne(updatePaymentDto.studentId);
    }
    if (updatePaymentDto.amount !== undefined) payment.amount = updatePaymentDto.amount;
    if (updatePaymentDto.paymentDate) payment.paymentDate = updatePaymentDto.paymentDate;
    if (updatePaymentDto.status) payment.status = updatePaymentDto.status;
    return this.paymentRepository.save(payment);
  }

  async remove(id: number): Promise<void> {
    const payment = await this.findOne(id);
    await this.paymentRepository.remove(payment);
  }
}

