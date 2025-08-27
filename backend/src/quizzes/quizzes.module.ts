import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Quiz } from './quiz.entity';
import { Question } from './question.entity';
import { QuizzesController } from './quizzes.controller';
import { QuizzesService } from './quizzes.service';
import { Course } from '../courses/course.entity';
import { QuizSubmission } from 'src/submissions/quiz-submission.entity';

@Module({
  imports: [TypeOrmModule.forFeature([Quiz, Question, Course,QuizSubmission])],
  controllers: [QuizzesController],
  providers: [QuizzesService],
})
export class QuizzesModule {}