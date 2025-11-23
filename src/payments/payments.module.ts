// src/payments/payments.module.ts
import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Payment } from './payment.entity';
import { PaymentsService } from './payments.service';
import { PaymentsController } from './payments.controller';
import { StudentsModule } from '../students/students.module'; // <-- import qilindi

@Module({
  imports: [TypeOrmModule.forFeature([Payment]), StudentsModule],
  providers: [PaymentsService],
  controllers: [PaymentsController],
  exports: [PaymentsService], 
})
export class PaymentsModule {}

