import { AssignmentResponseDto } from '../../assignments/dto/assignment-response.dto';

export class CourseResponseDto {
  id: number;
  name: string;
  description: string;
  assignments?: AssignmentResponseDto[];

  constructor(entity: any) {
    this.id = entity.id;
    this.name = entity.name;
    this.description = entity.description;
    // Map les assignments si présents
    this.assignments = entity.assignments?.map(a => new AssignmentResponseDto(a));
  }
}