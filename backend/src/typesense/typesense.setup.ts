import { TypesenseService } from './typesense.service';

export async function createTypesenseSchemas(typesenseService: TypesenseService) {
  const client = typesenseService.getClient();

  // Schéma Course
  await client.collections().create({
    name: 'courses',
    fields: [
      { name: 'id', type: 'int32' },
      { name: 'name', type: 'string' },
      { name: 'description', type: 'string' },
    ]
  }).catch(() => {}); // ignore si déjà créé

  // Schéma Assignment
  await client.collections().create({
    name: 'assignments',
    fields: [
      { name: 'id', type: 'int32' },
      { name: 'title', type: 'string' },
      { name: 'content', type: 'string' },
      { name: 'courseId', type: 'int32' }
    ]
  }).catch(() => {});
}