import { AssignmentResponseDto } from '../../assignments/dto/assignment-response.dto';

export class CourseResponseDto {
  id: number;
  title: string;
  description: string;
  assignments?: AssignmentResponseDto[];
   fileUrl?: string;
  resourceType?: string;

  constructor(entity: any) {
    this.id = entity.id;
    this.title = entity.title;
    this.description = entity.description;
    // Map les assignments si présents
    this.assignments = entity.assignments?.map(a => new AssignmentResponseDto(a));
      this.fileUrl = entity.fileUrl;
    this.resourceType = entity.resourceType;
  }
}