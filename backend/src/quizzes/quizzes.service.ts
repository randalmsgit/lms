import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Quiz } from './quiz.entity';
import { Question } from './question.entity';
import { Course } from '../courses/course.entity';

@Injectable()
export class QuizzesService {
  constructor(
    @InjectRepository(Quiz) private quizRepo: Repository<Quiz>,
    @InjectRepository(Question) private questionRepo: Repository<Question>,
    @InjectRepository(Course) private courseRepo: Repository<Course>,
  ) {}

  async create(data: any) {
    const course = await this.courseRepo.findOne({ where: { id: data.courseId } });
    if (!course) throw new Error('Course not found');
    const quiz = this.quizRepo.create({
      title: data.title,
      course,
      questions: data.questions,
    });
    return this.quizRepo.save(quiz);
  }

 async findOne(courseId: number): Promise<Quiz[]> {
  return this.quizRepo.find({
    where: { course: { id: courseId } },
    relations: ['questions', 'course'],
  });
}
  async findAll(): Promise<Quiz[]> {
    return this.quizRepo.find({
      relations: ['questions', 'course'], // charge les questions et le cours
    });
  }
}