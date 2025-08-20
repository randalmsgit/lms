import { Entity, PrimaryGeneratedColumn, ManyToOne, Column } from 'typeorm';
import { User } from '../users/user.entity';
import { Course } from '../courses/course.entity';

@Entity()
export class Progress {
  @PrimaryGeneratedColumn()
  id: number;

  @ManyToOne(() => User, user => user.progress, { eager: true })
  user: User;

  @ManyToOne(() => Course, course => course.progress, { eager: true })
  course: Course;

  @Column({ default: 0 })
  completion: number; // % d'avancement (0 à 100)
}