import { Controller, Post, Body, Get, Param , Query} from '@nestjs/common';
import { QuizzesService } from './quizzes.service';
import { CreateQuizDto} from './dto/create-quiz.dto'

@Controller('quizzes')
export class QuizzesController {
  constructor(private readonly quizzesService: QuizzesService) {}

 @Get(':id/submissions')
async getQuizSubmissions(@Param('id') id: number) {
  return this.quizzesService.getSubmissions(id);
}


 @Post()
async createQuiz(@Body() dto: CreateQuizDto) {
  return await this.quizzesService.create(dto);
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