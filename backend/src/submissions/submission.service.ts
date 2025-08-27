import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Submission } from './submission.entity';
import { CreateSubmissionDto } from './create-submission.dto';
import { Assignment } from '../assignments/assignment.entity';
import { User } from '../users/user.entity';

@Injectable()
export class SubmissionsService {
  constructor(
    @InjectRepository(Submission)
    private submissionsRepository: Repository<Submission>,
    @InjectRepository(Assignment)
    private assignmentsRepository: Repository<Assignment>,
    @InjectRepository(User)
    private usersRepository: Repository<User>,
  ) {}

  async create(dto: CreateSubmissionDto) {
    const assignment = await this.assignmentsRepository.findOneBy({ id: dto.assignmentId });
    const student = await this.usersRepository.findOneBy({ id: dto.studentId });

    if (!assignment || !student) {
      throw new Error('Assignment or student not found');
    }

    const submission = this.submissionsRepository.create({
      assignment,
      student,
      fileUrl: dto.fileUrl,
    });

    return this.submissionsRepository.save(submission);
  }

  async findByAssignment(assignmentId: number) {
    return this.submissionsRepository.find({
      where: { assignment: { id: assignmentId } },
      relations: ['student'],
    });
  }

  async findByStudent(studentId: number) {
    return this.submissionsRepository.find({
      where: { student: { id: studentId } },
      relations: ['assignment'],
    });
  }
}
