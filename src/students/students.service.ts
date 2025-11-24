import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Student } from './student.entity';
import { CreateStudentDto } from './dto/create.students.dto';
import { UpdateStudentDto } from './dto/update.students.dto';


@Injectable()
export class StudentsService {
  constructor(
    @InjectRepository(Student)
    private readonly studentRepository: Repository<Student>,
  ) {}

  async create(createStudentDto: CreateStudentDto): Promise<Student> {
    // EMAIL UNIQUENESS CHECK
    const exist = await this.studentRepository.findOne({
      where: { email: createStudentDto.email },
    });
    if (exist) {
      throw new BadRequestException('This email is already taken');
    }

    const student = this.studentRepository.create(createStudentDto);
    return this.studentRepository.save(student);
  }

  async findAll(): Promise<Student[]> {
    return this.studentRepository.find({ relations: ['group'] });
  }

  async findOne(id: number): Promise<Student> {
    const student = await this.studentRepository.findOne({ 
      where: { id }, 
      relations: ['group'] 
    });
    if (!student) throw new NotFoundException('Student not found');
    return student;
  }

  async update(id: number, updateStudentDto: UpdateStudentDto): Promise<Student> {
    const student = await this.findOne(id);

    // EMAIL CHECK DURING UPDATE
    if (updateStudentDto.email && updateStudentDto.email !== student.email) {
      const exist = await this.studentRepository.findOne({
        where: { email: updateStudentDto.email },
      });
      if (exist) {
        throw new BadRequestException('This email is already taken');
      }
    }

    Object.assign(student, updateStudentDto);
    return this.studentRepository.save(student);
  }

  async remove(id: number): Promise<void> {
    const student = await this.findOne(id);
    await this.studentRepository.remove(student);
  }
}

