/* import { Injectable,NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Discussion } from './discussion.entity';
import { Message } from './message.entity';
import { Course } from '../courses/course.entity';
import { User } from '../users/user.entity';
import { TypesenseService } from '../typesense/typesense.service';

@Injectable()
export class DiscussionsService {
constructor(
  @InjectRepository(Discussion) private discussionRepo: Repository<Discussion>,
  @InjectRepository(Message) private messageRepo: Repository<Message>,
  @InjectRepository(Course) private courseRepo: Repository<Course>,
  @InjectRepository(User) private userRepo: Repository<User>,
  private readonly typesenseService: TypesenseService,
) {}

  async createDiscussion(topic: string, courseId: number) {
  const course = await this.courseRepo.findOne({ where: { id: courseId } });

  if (!course) {
    throw new NotFoundException('Course not found');
  }

  const discussion = this.discussionRepo.create({ topic, course });
  const savedDiscussion = await this.discussionRepo.save(discussion);


try {
  await this.typesenseService.getClient().collections('discussions').documents().upsert({
    id: savedDiscussion.id.toString(),
    topic: savedDiscussion.topic,
    courseId: savedDiscussion.course.id,
    lastMessage: savedDiscussion.messages?.at(-1)?.content ?? ''
  });
} catch (err) {
  console.error('Typesense error:', err.response?.data ?? err.message);
}
  return savedDiscussion;
}


 async addMessage(content: string, discussionId: number, authorId: number) {
  const discussion = await this.discussionRepo.findOne({ where: { id: discussionId }, relations: ['course', 'messages'] });
  const author = await this.userRepo.findOneBy({ id: authorId });
  if (!author) throw new NotFoundException('Author not found');
  if (!discussion) throw new NotFoundException('Discussion not found');

  const message = new Message();
  message.content = content;
  message.discussion = discussion;
  message.author = author;
  const savedMessage = await this.messageRepo.save(message);

  try {
    await this.typesenseService.getClient().collections('discussions').documents().upsert({
      id: discussion.id.toString(), // toujours string
      topic: discussion.topic,
      courseId: discussion.course.id,
      lastMessage: savedMessage.content
    });
  } catch (err) {
    console.error('Typesense error (message):', err.response?.data ?? err.message);
  }
  return savedMessage;
}

  // Optionnel: mettre à jour l'index de la discussion pour le dernier message
  await this.typesenseService.getClient().collections('discussions').documents().upsert({
    id: discussion.id,
    topic: discussion.topic,
    courseId: discussion.course.id,
    lastMessage: savedMessage.content
  });

  return savedMessage;
}

  async getCourseDiscussions(courseId: number) {
    return this.discussionRepo.find({ where: { course: { id: courseId } }, relations: ['messages', 'messages.author'] });
  }

  // ... autres méthodes (delete, etc.)

}*/

import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Discussion } from './discussion.entity';
import { Message } from './message.entity';
import { Course } from '../courses/course.entity';
import { User } from '../users/user.entity';
import { TypesenseService } from '../typesense/typesense.service';
import { CreateMessageDto } from './dto/create-message.dto';

@Injectable()
export class DiscussionsService {
  constructor(
    @InjectRepository(Discussion) private discussionRepo: Repository<Discussion>,
    @InjectRepository(Message) private messageRepo: Repository<Message>,
    @InjectRepository(Course) private courseRepo: Repository<Course>,
    @InjectRepository(User) private userRepo: Repository<User>,
    private readonly typesenseService: TypesenseService,
  ) {}

  async createDiscussion(topic: string, courseId: number) {
    const course = await this.courseRepo.findOne({ where: { id: courseId } });

    if (!course) {
      throw new NotFoundException('Course not found');
    }

    const discussion = this.discussionRepo.create({ topic, course });
    const savedDiscussion = await this.discussionRepo.save(discussion);

    // Indexation Typesense
    try {
      await this.typesenseService.getClient().collections('discussions').documents().upsert({
        id: savedDiscussion.id.toString(),
        topic: savedDiscussion.topic,
        courseId: savedDiscussion.course.id,
        lastMessage: savedDiscussion.messages?.at(-1)?.content ?? ''
      });
    } catch (err) {
      console.error('Typesense error:', err.response?.data ?? err.message);
    }
    return savedDiscussion;
  }

  async addMessage(content: string, discussionId: number, authorId: number) {
    const discussion = await this.discussionRepo.findOne({
      where: { id: discussionId },
      relations: ['course', 'messages'],
    });
    const author = await this.userRepo.findOneBy({ id: authorId });
    if (!author) throw new NotFoundException('Author not found');
    if (!discussion) throw new NotFoundException('Discussion not found');

    const message = new Message();
    message.content = content;
    message.discussion = discussion;
    message.author = author;
    const savedMessage = await this.messageRepo.save(message);

    // Indexation Typesense (après sauvegarde du message)
    try {
      await this.typesenseService.getClient().collections('discussions').documents().upsert({
        id: discussion.id.toString(), // TOUJOURS string !
        topic: discussion.topic,
        courseId: discussion.course.id,
        lastMessage: savedMessage.content
      });
    } catch (err) {
      console.error('Typesense error (message):', err.response?.data ?? err.message);
    }

    return savedMessage;
  }

  async getCourseDiscussions(courseId: number) {
    return this.discussionRepo.find({
      where: { course: { id: courseId } },
      relations: ['messages', 'messages.author'],
    });
  }

  async searchMessages(query: string) {
  // Recherche Typesense
  const results = await this.typesenseService.getClient()
    .collections('discussions')
    .documents()
    .search({
      q: query,
      query_by: 'lastMessage', // ou 'topic,lastMessage' si tu veux chercher dans les deux
    });
  return (results.hits ?? []).map(hit => hit.document);
}

async findByCourseId(courseId: number): Promise<Discussion[]> {
  return this.discussionRepo.find({ where: { id: courseId} });
}

  // ... autres méthodes (delete, etc.)


  async findMessagesForDiscussion(discussionId: number) {
  try {
    return await this.messageRepo.find({
      where: { discussion: { id: discussionId } },
      relations: ['author'], // adapte ici selon ton entité
    });
  } catch (e) {
    console.error('Erreur findMessagesForDiscussion:', e);
    throw new Error('Erreur lors de la récupération des messages');
  }
}

async addMessageToDiscussion(discussionId: number, dto: CreateMessageDto) {
  const discussion = await this.discussionRepo.findOne({ where: { id: discussionId } });
  if (!discussion) throw new NotFoundException('Discussion not found');
  const user = await this.userRepo.findOne({ where: { id: dto.authorId} });
  if (!user) throw new NotFoundException('User not found');

  const message = this.messageRepo.create({
    content: dto.content,
    discussion,
    author: user // ou 'user' si c'est le nom dans l'entité Message
  });
  return await this.messageRepo.save(message);
}

}


