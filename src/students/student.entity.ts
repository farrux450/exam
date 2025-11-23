import { Group } from 'src/groups/group.entity';
import { Entity, Column, PrimaryGeneratedColumn, ManyToOne } from 'typeorm';


@Entity()
export class Student {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  firstName: string;

  @Column()
  lastName: string;

  @Column({ unique: true })
  email: string;

  @Column({ nullable: true })
  phone?: string;

  @ManyToOne(() => Group, group => group.students, { nullable: true })
  group: Group;

  @Column({ default: true })
  isActive: boolean;
}
