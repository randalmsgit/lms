import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Quiz } from './quiz.entity';
import { Question } from './question.entity';
import { Course } from '../courses/course.entity';
import { CreateQuizDto} from './dto/create-quiz.dto'
import { QuizSubmission } from '../submissions/quiz-submission.entity';
@Injectable()
export class QuizzesService {
  constructor(
    @InjectRepository(Quiz) private quizRepo: Repository<Quiz>,
    @InjectRepository(Question) private questionRepo: Repository<Question>,
    @InjectRepository(Course) private courseRepo: Repository<Course>,
    @InjectRepository(QuizSubmission) private quizSubRepo: Repository<QuizSubmission>,
  ) {}


  async getSubmissions(quizId: number) {
  return this.quizSubRepo.find({
    where: { quiz: { id: quizId } },
    relations: ['student'],
  });
}


async create(dto: CreateQuizDto) {
  const course = await this.courseRepo.findOne({ where: { id: dto.courseId } });
  if (!course) throw new Error('Course not found');
  const quiz = this.quizRepo.create({
    title: dto.title,
    course: course, // association correcte
    questions: dto.questions,
  });
  return await this.quizRepo.save(quiz);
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