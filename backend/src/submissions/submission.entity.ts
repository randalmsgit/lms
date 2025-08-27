import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, CreateDateColumn } from 'typeorm';
import { Assignment } from '../assignments/assignment.entity';
import { User } from '../users/user.entity';

@Entity()
export class Submission {
  @PrimaryGeneratedColumn()
  id: number;

  @ManyToOne(() => Assignment, assignment => assignment.submissions, { onDelete: 'CASCADE' })
  assignment: Assignment;

  @ManyToOne(() => User, user => user.submissions, { onDelete: 'CASCADE' })
  student: User;

  @Column()
  fileUrl: string;

  @CreateDateColumn()
  submittedAt: Date;

  @Column({ nullable: true })
  grade?: number; // note optionnelle
}
