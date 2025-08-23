import { Controller, Post, Body, Get, Param , Query} from '@nestjs/common';
import { QuizzesService } from './quizzes.service';

@Controller('quizzes')
export class QuizzesController {
  constructor(private readonly quizzesService: QuizzesService) {}

  @Post()
  create(@Body() data: any) {
    return this.quizzesService.create(data);
  }

  @Get(':id')
  findOne(@Param('id') id: number) {
    return this.quizzesService.findOne(Number(id));
  }

  @Get()
async findAll(@Query('courseId') courseId?: number) {
  if (courseId) {
       const quiz = await this.quizzesService.findOne(Number(courseId));
    return quiz ? [quiz] : []; 
  }
  return this.quizzesService.findAll();
}
}