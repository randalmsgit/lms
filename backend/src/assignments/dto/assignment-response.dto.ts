export class AssignmentResponseDto {
  id: number;
  title: string;
  content: string;
  courseId?: number;

  constructor(entity: any) {
    this.id = entity.id;
    this.title = entity.title;
    this.content = entity.content;
    this.courseId = entity.course?.id ?? entity.courseId;
  }
}