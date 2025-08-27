import { Controller, Post, Body, Get, Param,Query } from '@nestjs/common';
import { DiscussionsService } from './discussions.service';
import { CreateDiscussionDto } from './dto/create-discussion.dto';
import { CreateMessageDto } from './dto/create-message.dto';
import { TypesenseService } from '../typesense/typesense.service';

@Controller('discussions')
export class DiscussionsController {
  constructor(private discussionsService: DiscussionsService,   private readonly typesenseService: TypesenseService,) {}

   // AJOUTE ICI : gestion des messages pour une discussion
  @Get(':id/messages')
  async getMessages(@Param('id') id: number) {
    return this.discussionsService.findMessagesForDiscussion(Number(id));
  }

  @Post(':id/messages')
  async addMessage(@Param('id') id: number, @Body() dto: CreateMessageDto) {
    return this.discussionsService.addMessageToDiscussion(Number(id), dto);
  }
  
  @Post()
  createDiscussion(@Body() dto: CreateDiscussionDto) {
    return this.discussionsService.createDiscussion(dto.topic, dto.courseId);
  }



  @Get('course/:courseId')
  getCourseDiscussions(@Param('courseId') courseId: number) {
    return this.discussionsService.getCourseDiscussions(Number(courseId));
  }

@Get()
async getDiscussions(@Query('courseId') courseId: number) {
  return this.discussionsService.findByCourseId(courseId);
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
  constructor(private typesenseService: TypesenseService,private readonly discussionsService: DiscussionsService,
)
   {}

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

@Get(':id/messages')
async getMessages(@Param('id') id: number) {
  return this.discussionsService.findMessagesForDiscussion(id);
}

@Post(':id/messages')
async addMessage(@Param('id') id: number, @Body() dto: CreateMessageDto) {
  return this.discussionsService.addMessageToDiscussion(id, dto);
}



}