import { Entity, Column, PrimaryGeneratedColumn, ManyToOne, CreateDateColumn } from 'typeorm';
import { Student } from '../students/student.entity';

@Entity()
export class Attendance {
  @PrimaryGeneratedColumn()
  id: number;

  @ManyToOne(() => Student, student => student.id, { eager: true })
  student: Student;

  @Column({ type: 'date' })
  date: string;

  @Column({ default: true })
  isPresent: boolean;

  @CreateDateColumn()
  createdAt: Date;
}
