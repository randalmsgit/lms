import { Injectable } from '@nestjs/common';
import * as Typesense from 'typesense';

@Injectable()
export class TypesenseService {
  private client: Typesense.Client;

  constructor() {
    this.client = new Typesense.Client({
      nodes: [
        {
          port: +(process.env.TYPESENSE_PORT || 8108),
host: process.env.TYPESENSE_HOST || 'localhost',
protocol: process.env.TYPESENSE_PROTOCOL || 'http',

        },
      ],
      apiKey: process.env.TYPESENSE_API_KEY || '',
      connectionTimeoutSeconds: 2,
    });
  }

  getClient() {
    return this.client;
  }

// Création des collections (schémas)
  async createCollections() {
    const client = this.getClient();
    // Courses
    try {
      await client.collections('courses').retrieve();
    } catch {
      await client.collections().create({
        name: 'courses',
        fields: [
          { name: 'id', type: 'int32' },
          { name: 'name', type: 'string' },
          { name: 'description', type: 'string' },
        ],
      });
    }
    // Assignments
    try {
      await client.collections('assignments').retrieve();
    } catch {
      await client.collections().create({
        name: 'assignments',
        fields: [
          { name: 'id', type: 'int32' },
          { name: 'title', type: 'string' },
          { name: 'content', type: 'string' },
          { name: 'courseId', type: 'int32' },
        ],
      });
    }
    // Discussions
  try {
    await client.collections('discussions').retrieve();
  } catch {
    await client.collections().create({
      name: 'discussions',
      fields: [
        { name: 'id', type: 'int32' },
        { name: 'topic', type: 'string' },
        { name: 'courseId', type: 'int32', facet: true },
        { name: 'lastMessage', type: 'string', optional: true }
      ]
    });
  }
  }
}