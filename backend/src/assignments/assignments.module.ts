import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AssignmentsController } from './assignments.controller';
import { AssignmentsService } from './assignments.service';
import { Assignment } from './assignment.entity';
import { Course } from '../courses/course.entity';
import { TypesenseModule } from '../typesense/typesense.module';

@Module({
  imports: [TypeOrmModule.forFeature([Assignment, Course, ]), TypesenseModule,],
  controllers: [AssignmentsController],
  providers: [AssignmentsService],        // ← IMPORTANT !
  exports: [AssignmentsService],          // Exporte si tu veux l’utiliser ailleurs
})
export class AssignmentsModule {}