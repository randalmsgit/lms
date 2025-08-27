import { Controller, Get, Post, Put, Delete, Body, Param ,Query,UploadedFile, UseInterceptors,} from '@nestjs/common';
import { AssignmentsService } from './assignments.service';
import { CreateAssignmentDto } from './dto/create-assignment.dto';
import { UpdateAssignmentDto } from './dto/update-assignment.dto';
import { FileInterceptor } from '@nestjs/platform-express';
import { diskStorage } from 'multer';
import { extname } from 'path';
import {SubmissionsService} from '../submissions/submission.service';


import { TypesenseService } from '../typesense/typesense.service';

@Controller('assignments')
export class AssignmentsController {
  constructor(private typesenseService: TypesenseService,
      private readonly assignmentsService: AssignmentsService,
      private submissionService: SubmissionsService,
  ) {}

@Get(':id/submissions')
async getSubmissions(@Param('id') id: number) {
  return this.assignmentsService.getSubmissions(id);
}


  @Post(':id/submit')
  @UseInterceptors(
    FileInterceptor('file', {
      storage: diskStorage({
        destination: './uploads/submissions',
        filename: (req, file, cb) => {
          const uniqueSuffix =
            Date.now() + '-' + Math.round(Math.random() * 1e9);
          cb(null, uniqueSuffix + extname(file.originalname));
        },
      }),
      limits: { fileSize: 20 * 1024 * 1024 },
    }),
  )
  async submitAssignment(
    @Param('id') id: number,
    @UploadedFile() file: Express.Multer.File,
    @Body('studentId') studentId: number,
  ) {
    // ⚡ Ici tu peux stocker en BDD une "submission"
    return this.assignmentsService.submitAss(id, studentId, file.path);
  }

  @Get('search')
  async search(@Query('q') q: string) {
    const results = await this.typesenseService.getClient()
      .collections('assignments')
      .documents()
      .search({
        q,
        query_by: 'title,content',
      });
    return results.hits?.map((hit: any) => hit.document) ?? [];
  }


  @Get()
getAssignments(@Query('courseId') courseId: number) {
  return this.assignmentsService.findByCourseId(Number(courseId));
}

  @Get()
async findAll(@Query('courseId') courseId?: number) {
  if (courseId) {
    return this.assignmentsService.findOne(Number(courseId));
  }
  return this.assignmentsService.findAll();
}

  @Get(':id')
  findOne(@Param('id') id: number) {
    return this.assignmentsService.findOne(Number(id));
  }

@Post()
@UseInterceptors(FileInterceptor('file'))
async createAssignment(
  @UploadedFile() file: Express.Multer.File,
  @Body() dto: CreateAssignmentDto,
) {
  // Enregistre le fichier sur le serveur ou cloud, stocke le path/url dans l'entité Assignment
}


  @Post()
  create(@Body() data: CreateAssignmentDto) {
    return this.assignmentsService.create(data);
  }

  @Put(':id')
  update(@Param('id') id: number, @Body() data: UpdateAssignmentDto) {
    return this.assignmentsService.update(Number(id), data);
  }

  @Delete(':id')
  remove(@Param('id') id: number) {
    return this.assignmentsService.remove(Number(id));
  }
}