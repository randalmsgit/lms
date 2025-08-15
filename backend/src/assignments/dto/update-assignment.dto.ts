import { IsString, IsOptional, MinLength, MaxLength } from 'class-validator';

export class UpdateAssignmentDto {
  @IsOptional()
  @IsString()
  @MinLength(3)
  @MaxLength(100)
  title?: string;

  @IsOptional()
  @IsString()
  @MaxLength(2000)
  content?: string;
}