import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { CoursesController } from './courses.controller';
import { CoursesService } from './courses.service';
import { Course } from './course.entity';
import { Assignment } from '../assignments/assignment.entity';
import { TypesenseModule } from '../typesense/typesense.module';
import { TypesenseService } from '../typesense/typesense.service';
import { Quiz } from '../quizzes/quiz.entity';
import { AssignmentSubmission } from '../submissions/assignment-submission.entity';
import { QuizSubmission } from '../submissions/quiz-submission.entity';


@Module({
  imports: [TypeOrmModule.forFeature([ Course,
      Assignment,
      Quiz,
      AssignmentSubmission,
      QuizSubmission,]),TypesenseModule,],
  controllers: [CoursesController],
  providers: [CoursesService],
  exports: [CoursesService],
})
export class CoursesModule {}