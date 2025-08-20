import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Discussion } from './discussion.entity';
import { Message } from './message.entity';
import { DiscussionsService } from './discussions.service';
import { DiscussionsController } from './discussions.controller';
import { TypesenseModule } from '../typesense/typesense.module';
import { User } from '../users/user.entity';
import { Course } from '../courses/course.entity';

@Module({
  imports: [
    TypeOrmModule.forFeature([Discussion, Message, User, Course]),
    TypesenseModule,
  ],
  providers: [DiscussionsService],
  controllers: [DiscussionsController],
  exports: [DiscussionsService],
})
export class DiscussionsModule {}