import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AssignmentsController } from './assignments.controller';
import { AssignmentsService } from './assignments.service';
import { Assignment } from './assignment.entity';
import { Course } from '../courses/course.entity';
import {User} from '../users/user.entity';
import { Submission } from '../submissions/submission.entity';  
import { TypesenseModule } from '../typesense/typesense.module';
import { TypesenseService } from '../typesense/typesense.service';
import { AssignmentSubmission } from '../submissions/assignment-submission.entity';
import { SubmissionsModule } from '../submissions/submissions.module';


@Module({
  imports: [TypeOrmModule.forFeature([ Assignment,
      Submission, // ⚡ obligatoire
      User,
      AssignmentSubmission, ]),SubmissionsModule, TypesenseModule,],
  controllers: [AssignmentsController],
  providers: [AssignmentsService],        // ← IMPORTANT !
  exports: [AssignmentsService],          // Exporte si tu veux l’utiliser ailleurs
})
export class AssignmentsModule {}