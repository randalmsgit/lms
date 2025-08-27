import { Entity, PrimaryGeneratedColumn, Column, ManyToOne } from 'typeorm';
import { Quiz } from '../quizzes/quiz.entity';   
import { User } from '../users/user.entity';

@Entity()
export class QuizSubmission {
  @PrimaryGeneratedColumn()
  id: number;

  @ManyToOne(() => Quiz, q => q.submissions, { onDelete: 'CASCADE' })
  quiz: Quiz;

  @ManyToOne(() => User, u => u.quizSubmissions, { onDelete: 'CASCADE' })
  student: User;


  @Column('json')
  answers: any;

  @Column('int')
  score: number;

  @Column({ type: 'timestamp', default: () => 'CURRENT_TIMESTAMP' })
  submittedAt: Date;
}
