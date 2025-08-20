import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, OneToMany } from 'typeorm';
import { Course } from '../courses/course.entity';
import { Message } from './message.entity';


@Entity()
export class Discussion {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  topic: string;

  @ManyToOne(() => Course, course => course.discussions, { eager: true })
  course: Course;

  @OneToMany(() => Message, message => message.discussion, { cascade: true })
  messages: Message[];
}