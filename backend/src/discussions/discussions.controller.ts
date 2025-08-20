import { Controller, Post, Body, Get, Param,Query } from '@nestjs/common';
import { DiscussionsService } from './discussions.service';
import { CreateDiscussionDto } from './dto/create-discussion.dto';
import { CreateMessageDto } from './dto/create-message.dto';
import { TypesenseService } from '../typesense/typesense.service';

@Controller('discussions')
export class DiscussionsController {
  constructor(private discussionsService: DiscussionsService,   private readonly typesenseService: TypesenseService,) {}

  @Post()
  createDiscussion(@Body() dto: CreateDiscussionDto) {
    return this.discussionsService.createDiscussion(dto.topic, dto.courseId);
  }

  @Post('message')
  addMessage(@Body() dto: CreateMessageDto) {
    return this.discussionsService.addMessage(dto.content, dto.discussionId, dto.authorId);
  }

  @Get('course/:courseId')
  getCourseDiscussions(@Param('courseId') courseId: number) {
    return this.discussionsService.getCourseDiscussions(Number(courseId));
  }
   @Get('search')
  async search(@Query('q') q: string) {
    const results = await this.typesenseService.getClient()
      .collections('discussions')
      .documents()
      .search({
        q,
        query_by: 'topic,lastMessage',
      });
    return results.hits?.map((hit: any) => hit.document) ?? [];
  }
  
}
// Pour messages
@Controller('messages')
export class MessagesController {
  constructor(private typesenseService: TypesenseService) {}

  @Get('search')
  async search(@Query('q') q: string) {
    const results = await this.typesenseService.getClient()
      .collections('messages')
      .documents()
      .search({
        q,
        query_by: 'content',
      });
    return results.hits?.map((hit: any) => hit.document) ?? [];
  }
}