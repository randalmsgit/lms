import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Assignment } from './assignment.entity';
import { Submission } from '../submissions/submission.entity';
import { User } from '../users/user.entity';
import { CreateAssignmentDto } from './dto/create-assignment.dto';
import { UpdateAssignmentDto } from './dto/update-assignment.dto';
import { Course } from '../courses/course.entity';

import { TypesenseService } from '../typesense/typesense.service';
import { AssignmentSubmission } from '../submissions/assignment-submission.entity';


@Injectable()
export class AssignmentsService {
  constructor(
    @InjectRepository(Assignment)
    private assignmentRepo: Repository<Assignment>,
    
    @InjectRepository(Submission)   // <- ICI index [1]
    private submissionsRepository: Repository<Submission>,

    @InjectRepository(User)
    private usersRepository: Repository<User>,
    @InjectRepository(AssignmentSubmission)
    private assignmentSubRepo: Repository<AssignmentSubmission>,
    private typesenseService: TypesenseService,
  ) {}


  async getSubmissions(assignmentId: number) {
  return this.assignmentSubRepo.find({
    where: { assignment: { id: assignmentId } },
    relations: ['student'],
  });
}

 async submitAss(assignmentId: number, studentId: number, fileUrl: string) {
  const assignment = await this.assignmentRepo.findOneBy({ id: assignmentId });
  const student = await this.usersRepository.findOneBy({ id: studentId });

  if (!assignment || !student) {
    throw new Error("Assignment ou étudiant introuvable");
  }

  const submission = this.submissionsRepository.create({
    assignment,
    student,
    fileUrl,
  });

  return this.submissionsRepository.save(submission);
}



  async create(data: Partial<Assignment>) {
    const assignment = this.assignmentRepo.create(data);
    const saved = await this.assignmentRepo.save(assignment);
    // Indexation Typesense
    await this.typesenseService.getClient().collections('assignments').documents().upsert({
      id: saved.id,
      title: saved.title,
      content: saved.content,
      courseId: saved.course?.id,
    });
    return saved;
  }

  async update(id: number, data: Partial<Assignment>) {
    const updated = await this.assignmentRepo.save({ ...data, id });
    await this.typesenseService.getClient().collections('assignments').documents().upsert({
      id: updated.id,
      title: updated.title,
      content: updated.content,
      courseId: updated.course?.id 
    });
    return updated;
  }

  async remove(id: number) {
    await this.assignmentRepo.delete(id);
    await this.typesenseService.getClient().collections('assignments').documents(String(id)).delete();
    return { deleted: true };
  }



  findAll() {
    return this.assignmentRepo.find({ relations: ['course'] });
  }

  findOne(id: number) {
    return this.assignmentRepo.findOne({
      where: { id },
      relations: ['course'],
    });
  }
  
async findByCourseId(courseId: number) {
  return this.assignmentRepo.find({ where: { course: { id: courseId } } });
}

  /*
  async create(data: CreateAssignmentDto) {
    const course = await this.coursesRepository.findOne({ where: { id: data.courseId } });
    if (!course) throw new Error('Course not found');
    const assignment = this.assignmentsRepository.create({
      title: data.title,
      content: data.content,
      course: course,
    });
    return this.assignmentsRepository.save(assignment);
  }

  async update(id: number, data: UpdateAssignmentDto) {
    await this.assignmentsRepository.update(id, data);
    return this.findOne(id);
  }

  async remove(id: number) {
    await this.assignmentsRepository.delete(id);
    return { deleted: true };
  } */
}