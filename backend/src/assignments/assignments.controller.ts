import { Controller, Get, Post, Put, Delete, Body, Param ,Query} from '@nestjs/common';
import { AssignmentsService } from './assignments.service';
import { CreateAssignmentDto } from './dto/create-assignment.dto';
import { UpdateAssignmentDto } from './dto/update-assignment.dto';

import { TypesenseService } from '../typesense/typesense.service';

@Controller('assignments')
export class AssignmentsController {
  constructor(private typesenseService: TypesenseService,
      private readonly assignmentsService: AssignmentsService
  ) {}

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