import { IsString, IsNotEmpty, IsNumber, MinLength, MaxLength } from 'class-validator';

export class CreateAssignmentDto {
  @IsString()
  @IsNotEmpty()
  @MinLength(3)
  @MaxLength(100)
  title: string;

  @IsString()
  @MaxLength(2000)
  content: string;

  @IsNumber()
  courseId: number;
}