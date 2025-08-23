import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Course } from './course.entity';
import { CreateCourseDto } from './dto/create-course.dto';
import { UpdateCourseDto } from './dto/update-course.dto';

@Injectable()
export class CoursesService {
  constructor(
    @InjectRepository(Course)
    private coursesRepository: Repository<Course>,
  ) {}

  findAll() {
    return this.coursesRepository.find({ relations: ['assignments'] });
  }

  findOne(id: number) {
    return this.coursesRepository.findOne({
      where: { id },
      relations: ["quizzes", "assignments", "discussions"],
    });
  }

  create(data: CreateCourseDto) {
    const course = this.coursesRepository.create(data);
    return this.coursesRepository.save(course);
  }

  async update(id: number, data: UpdateCourseDto) {
    await this.coursesRepository.update(id, data);
    return this.findOne(id);
  }

  async remove(id: number) {
    await this.coursesRepository.delete(id);
    return { deleted: true };
  }
}