import { IsString, IsArray } from 'class-validator';

export class CreateQuestionDto {
  @IsString()
  text: string;

  @IsArray()
  @IsString({ each: true })
  choices: string[];

  @IsString()
  correctAnswer: string;
}