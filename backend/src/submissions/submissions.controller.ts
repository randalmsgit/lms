import {
  Controller,
  Post,
  Param,
  UseInterceptors,
  UploadedFile,
  Body,
  Get,
} from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';
import { diskStorage } from 'multer';
import { extname } from 'path';
import { SubmissionsService } from './submission.service';

@Controller('submissions')
export class SubmissionsController {
  constructor(private readonly submissionsService: SubmissionsService) {}

  @Post(':assignmentId')
  @UseInterceptors(
    FileInterceptor('file', {
      storage: diskStorage({
        destination: './uploads/submissions',
        filename: (req, file, cb) => {
          const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1e9);
          cb(null, uniqueSuffix + extname(file.originalname));
        },
      }),
    }),
  )
  async create(
    @Param('assignmentId') assignmentId: number,
    @UploadedFile() file: Express.Multer.File,
    @Body('studentId') studentId: number,
  ) {
    return this.submissionsService.create({
      assignmentId,
      studentId,
      fileUrl: file.path,
    });
  }

  @Get('assignment/:assignmentId')
  async getByAssignment(@Param('assignmentId') assignmentId: number) {
    return this.submissionsService.findByAssignment(assignmentId);
  }

  @Get('student/:studentId')
  async getByStudent(@Param('studentId') studentId: number) {
    return this.submissionsService.findByStudent(studentId);
  }
}
