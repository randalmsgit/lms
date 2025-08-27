import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Course } from './course.entity';
import { CreateCourseDto } from './dto/create-course.dto';
import { UpdateCourseDto } from './dto/update-course.dto';
import { Assignment } from '../assignments/assignment.entity';
import { Quiz } from '../quizzes/quiz.entity';
import { AssignmentSubmission } from '../submissions/assignment-submission.entity';
import { QuizSubmission } from '../submissions/quiz-submission.entity';


@Injectable()
export class CoursesService {
  constructor(
    @InjectRepository(Course)
    private coursesRepository: Repository<Course>,
    @InjectRepository(Assignment)
    private assignmentsRepo: Repository<Assignment>,
    @InjectRepository(Quiz)
    private quizzesRepo: Repository<Quiz>,
    @InjectRepository(AssignmentSubmission)
    private assignmentSubRepo: Repository<AssignmentSubmission>,
    @InjectRepository(QuizSubmission)
    private quizSubRepo: Repository<QuizSubmission>,
  ) {}

  async getProgress(courseId: number, studentId: number) {
  const totalAssignments = await this.assignmentsRepo.count({ where: { course: { id: courseId } } });
  const totalQuizzes = await this.quizzesRepo.count({ where: { course: { id: courseId } } });

  const doneAssignments = await this.assignmentSubRepo.count({
    where: { assignment: { course: { id: courseId } }, student: { id: studentId } },
  });

  const doneQuizzes = await this.quizSubRepo.count({
    where: { quiz: { course: { id: courseId } }, student: { id: studentId } },
  });

  const total = totalAssignments + totalQuizzes;
  const completed = doneAssignments + doneQuizzes;
  const percentage = total > 0 ? (completed / total) * 100 : 0;

  return { studentId, courseId, progress: percentage };
}


  findAll() {
    return this.coursesRepository.find({ relations: ['assignments'] });
  }

  findOne(id: number) {
    return this.coursesRepository.findOne({
      where: { id },
      relations: ["quizzes", "assignments", "discussions"],
    });
  }

  create(data: CreateCourseDto) {
    const course = this.coursesRepository.create(data);
    return this.coursesRepository.save(course);
  }

  async update(id: number, data: UpdateCourseDto) {
    await this.coursesRepository.update(id, data);
    return this.findOne(id);
  }

  async remove(id: number) {
    await this.coursesRepository.delete(id);
    return { deleted: true };
  }
}