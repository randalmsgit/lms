import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Submission } from './submission.entity';
import { SubmissionsService } from './submission.service';
import { SubmissionsController } from './submissions.controller';
import { Assignment } from '../assignments/assignment.entity';
import { User } from '../users/user.entity';
import { QuizSubmission } from 'src/submissions/quiz-submission.entity';
import { AssignmentSubmission } from 'src/submissions/assignment-submission.entity';

@Module({
  imports: [TypeOrmModule.forFeature([Submission, Assignment, User,AssignmentSubmission, QuizSubmission])],
  providers: [SubmissionsService],
  controllers: [SubmissionsController],
  exports: [SubmissionsService],
})
export class SubmissionsModule {}
