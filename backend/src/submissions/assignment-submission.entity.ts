
import { Entity, PrimaryGeneratedColumn, Column, ManyToOne } from 'typeorm';
import { Assignment } from '../assignments/assignment.entity';
import { Submission } from './submission.entity';
import { User } from '../users/user.entity';

@Entity()
export class AssignmentSubmission {
  @PrimaryGeneratedColumn()
  id: number;

  @ManyToOne(() => Assignment, a => a.submissions, { onDelete: 'CASCADE' })
  assignment: Assignment;

  @ManyToOne(() => User, u => u.assignmentSubmissions, { onDelete: 'CASCADE' })
  student: User;

  @Column({ nullable: true })
  fileUrl: string;

  @Column({ type: 'timestamp', default: () => 'CURRENT_TIMESTAMP' })
  submittedAt: Date;
}
