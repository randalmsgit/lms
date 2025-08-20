import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Progress } from './progress.entity';
import { User } from '../users/user.entity';
import { Course } from '../courses/course.entity';
import { ProgressService } from './progress.service';
import { ProgressController } from './progress.controller';
import { TypesenseModule } from '../typesense/typesense.module';

@Module({
  imports: [TypeOrmModule.forFeature([Progress, User, Course]),TypesenseModule],
  providers: [ProgressService],
  controllers: [ProgressController],
})
export class ProgressModule {}