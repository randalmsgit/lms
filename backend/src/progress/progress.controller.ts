import { Controller, Get, Put, Param, Body } from '@nestjs/common';
import { ProgressService } from './progress.service';
import { UpdateProgressDto } from './dto/update-progress.dto';
import { TypesenseService } from '../typesense/typesense.service';

@Controller('progress')
export class ProgressController {
  constructor(private progressService: ProgressService,   private readonly typesenseService: TypesenseService,) {}

  @Get(':userId')
  getUserProgress(@Param('userId') userId: number) {
    return this.progressService.findUserProgress(Number(userId));
  }

  @Put(':userId/:courseId')
  updateProgress(
    @Param('userId') userId: number,
    @Param('courseId') courseId: number,
    @Body() dto: UpdateProgressDto,
  ) {
    return this.progressService.updateProgress(Number(userId), Number(courseId), dto.completion);
  }
}