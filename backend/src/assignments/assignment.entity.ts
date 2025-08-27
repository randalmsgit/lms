import { Entity, PrimaryGeneratedColumn, Column, ManyToOne,OneToMany } from 'typeorm';
import { Course } from '../courses/course.entity';
import { Submission } from '../submissions/submission.entity';
import { AssignmentSubmission } from '../submissions/assignment-submission.entity';


@Entity()
export class Assignment {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  title: string;

  @Column()
  content: string;

  @ManyToOne(() => Course, course => course.assignments)
  course: Course;

    @OneToMany(() => Submission, submission => submission.assignment)
  submissions: Submission[];

 
@OneToMany(() => AssignmentSubmission, sub => sub.assignment)
submissionss: AssignmentSubmission[];


   // Clé étrangère explicite
  @Column({ nullable: true })
  courseId: number;
}