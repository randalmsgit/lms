import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { CoursesController } from './courses.controller';
import { CoursesService } from './courses.service';
import { Course } from './course.entity';
import { Assignment } from '../assignments/assignment.entity';
import { TypesenseModule } from '../typesense/typesense.module';

@Module({
  imports: [TypeOrmModule.forFeature([Course, Assignment]),TypesenseModule,],
  controllers: [CoursesController],
  providers: [CoursesService],
  exports: [CoursesService],
})
export class CoursesModule {}