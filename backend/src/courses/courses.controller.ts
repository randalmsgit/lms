import { 
  Controller, Get, Post, Put, Delete, Body, UploadedFile, UseInterceptors, Param, Query 
} from '@nestjs/common';
import { CoursesService } from './courses.service';
import { CreateCourseDto } from './dto/create-course.dto';
import { UpdateCourseDto } from './dto/update-course.dto';
import { CourseResponseDto } from './dto/course-response.dto';
import { FileInterceptor } from '@nestjs/platform-express';
import { diskStorage } from 'multer';
import { extname } from 'path';
import { TypesenseService } from '../typesense/typesense.service';

@Controller('courses')
export class CoursesController {
  constructor(
    private readonly coursesService: CoursesService,
    private readonly typesenseService: TypesenseService,
  ) {}

@Get(':courseId/progress')
async getProgress(
  @Param('courseId') courseId: number,
  @Query('studentId') studentId: number,
) {
  return this.coursesService.getProgress(courseId, studentId);
}

  @Get('search')
  async search(@Query('q') q: string) {
    const results = await this.typesenseService.getClient()
      .collections('courses')
      .documents()
      .search({
        q,
        query_by: 'name,description',
      });
    //return results.hits.map((hit: any) => hit.document);
    return results.hits?.map((hit: any) => hit.document) ?? [];
  }

 @Post()
  @UseInterceptors(
    FileInterceptor('file', {
      storage: diskStorage({
        destination: './uploads/courses',
        filename: (req, file, cb) => {
          const uniqueSuffix =
            Date.now() + '-' + Math.round(Math.random() * 1e9);
          cb(null, uniqueSuffix + extname(file.originalname));
        },
      }),
      limits: { fileSize: 20 * 1024 * 1024 }, // 20 MB
    }),
  )
  async create(
    @UploadedFile() file: Express.Multer.File,
    @Body() body: CreateCourseDto,
  ) {
    const resourceType = file
      ? file.mimetype.includes('pdf')
        ? 'pdf'
        : file.mimetype.includes('video')
        ? 'video'
        : file.mimetype.includes('msword') ||
          file.mimetype.includes('word') ||
          file.mimetype.includes('officedocument')
        ? 'doc'
        : 'other'
      : body.resourceType || 'other';

    const course = {
      ...body,
      fileUrl: file ? `/uploads/courses/${file.filename}` : undefined,
      resourceType,
    };

    return this.coursesService.create(course);
  }


  @Get(':id')
  async findOne(@Param('id') id: number): Promise<CourseResponseDto> {
    const course = await this.coursesService.findOne(Number(id));
    return new CourseResponseDto(course);
  }

  @Get()
  findAll() {
    return this.coursesService.findAll();
  }



  @Put(':id')
  update(@Param('id') id: number, @Body() data: UpdateCourseDto) {
    return this.coursesService.update(Number(id), data);
  }

  @Delete(':id')
  remove(@Param('id') id: number) {
    return this.coursesService.remove(Number(id));
  }
}