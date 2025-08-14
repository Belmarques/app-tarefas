import type { FastifyInstance } from 'fastify';
import z from 'zod';
import { verifyJWT } from '../middlewares/verify-jwt';
import { authenticateResponse } from '../types/authenticate-user-schema';
import {
  CreateUserResponseSchema,
  createUserSchema,
} from '../types/create-user-schema';
import {
  authenticateBodySchema,
  authenticateUserController,
} from './authenticate-user-controller';
import { updateTaskStatusController } from './completed-task-controller';
import { createTaskController } from './create-task-controller';
import { createUserController } from './create-user-controller';
import { deleteTaskController } from './delete-task-controller';
import { getTaskController } from './get-task-controller';
import { getTaskIdController } from './get-task-id-controller';
import { updateTaskController } from './updated-task-controller';

export function userRouter(app: FastifyInstance) {
  app.post(
    '/user',
    {
      schema: {
        body: createUserSchema,
        response: {
          201: CreateUserResponseSchema,
        },
        description: 'Cria um novo usuário',
        summary: 'Criar usuário',
        tags: ['User'],
      },
    },
    createUserController
  );
  app.post(
    '/login',
    {
      schema: {
        body: authenticateBodySchema,
        response: {
          200: authenticateResponse,
        },
        description: 'Login',
        summary: 'Login',
        tags: ['User'],
      },
    },
    authenticateUserController
  );
  app.post(
    '/task',
    {
      onRequest: [verifyJWT],
      schema: {
        body: z.object({
          title: z.string().min(6),
          description: z.string().min(6),
        }),
        description: 'Create Task',
        security: [{ bearerAuth: [] }],
        summary: 'Task',
        tags: ['Task'],
      },
    },
    createTaskController
  );
  app.get(
    '/task',
    {
      onRequest: [verifyJWT],
      schema: {
        querystring: z
          .object({
            status: z.enum(['COMPLETED', 'INCOMPLETE', 'PENDING']).optional(),
            startDate: z.string().optional(),
            search: z.string().optional(),
            page: z.coerce.number().min(1).default(1),
          })
          .describe('Filtros de busca de tasks'),
        description: 'Get user task',
        security: [{ bearerAuth: [] }],
        summary: 'Task',
        tags: ['Task'],
      },
    },
    getTaskController
  );
  app.patch(
    '/task/:id',
    {
      onRequest: [verifyJWT],
      schema: {
        params: z.object({
          id: z.string(),
        }),
        body: z.object({
          status: z.enum(['COMPLETED', 'INCOMPLETE', 'PENDING']),
        }),
        description: 'Completed Task',
        security: [{ bearerAuth: [] }],
        summary: 'Task',
        tags: ['Task'],
      },
    },
    updateTaskStatusController
  );
  app.delete(
    '/task/:id',
    {
      onRequest: [verifyJWT],
      schema: {
        params: z.object({
          id: z.string(),
        }),

        description: 'Delete Task',
        security: [{ bearerAuth: [] }],
        summary: 'Task',
        tags: ['Task'],
      },
    },
    deleteTaskController
  );
  app.get(
    '/task/:id',
    {
      onRequest: [verifyJWT],
      schema: {
        params: z.object({
          id: z.string(),
        }),
        description: 'Get id task',
        security: [{ bearerAuth: [] }],
        summary: 'Task',
        tags: ['Task'],
      },
    },
    getTaskIdController
  );
  app.patch(
    '/uptade/task/:id',
    {
      onRequest: [verifyJWT],
      schema: {
        params: z.object({
          id: z.string(),
        }),
        body: z.object({
          title: z.string(),
          description: z.string(),
        }),
        description: 'Update Task',
        security: [{ bearerAuth: [] }],
        summary: 'Task',
        tags: ['Task'],
      },
    },
    updateTaskController
  );
}
