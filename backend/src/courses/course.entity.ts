import { Entity, PrimaryGeneratedColumn, Column, OneToMany } from 'typeorm';
import { Assignment } from '../assignments/assignment.entity';
import { Quiz } from 'src/quizzes/quiz.entity';

import { Discussion } from '../discussions/discussion.entity';

import { Progress } from '../progress/progress.entity';

@Entity()
export class Course {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  title: string;

  @Column()
  description: string;

  @Column({ nullable: true })
  fileUrl: string; // Chemin ou URL du fichier

  @Column({ nullable: true })
  resourceType: string; // 'pdf', 'video', 'doc', etc.
  

  @OneToMany(() => Assignment, assignment => assignment.course)
  assignments: Assignment[];

  @OneToMany(() => Quiz, quiz => quiz.course)
quizzes: Quiz[];

@OneToMany(() => Discussion, discussion => discussion.course)
discussions: Discussion[];

@OneToMany(() => Progress, progress => progress.course)
progress: Progress[];
}