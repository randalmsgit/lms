import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Progress } from './progress.entity';
import { User } from '../users/user.entity';
import { Course } from '../courses/course.entity';

@Injectable()
export class ProgressService {
  constructor(
    @InjectRepository(Progress) private repo: Repository<Progress>,
    @InjectRepository(User) private userRepo: Repository<User>,
    @InjectRepository(Course) private courseRepo: Repository<Course>,
  ) {}

  findUserProgress(userId: number) {
    return this.repo.find({ where: { user: { id: userId } } });
  }

  async updateProgress(userId: number, courseId: number, completion: number) {
    let progress = await this.repo.findOne({ where: { user: { id: userId }, course: { id: courseId } } });
    if (!progress) {
      const user = await this.userRepo.findOneBy({ id: userId });
      const course = await this.courseRepo.findOneBy({ id: courseId });
      progress = this.repo.create({
  user,
  course,
  completion,
} as Partial<Progress>)
    } else {
      progress.completion = completion;
    }
    return this.repo.save(progress);
  }
}