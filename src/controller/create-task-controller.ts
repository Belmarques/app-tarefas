import type { FastifyReply, FastifyRequest } from 'fastify';
import z from 'zod';
import { PrismaTaskRepository } from '../repositories/prisma/prisma-task-repository';
import { PrismaUserRepository } from '../repositories/prisma/prisma-user-respository';
import { CreateTaskServices } from '../services/create-task-services';

export async function createTaskController(
  request: FastifyRequest,
  reply: FastifyReply
) {
  const CreateTaskBodySchema = z.object({
    title: z.string().min(6, 'O título deve ter ao menos 6 caracteres'),
    description: z
      .string()
      .min(6, 'O description deve ter ao menos 6 caracteres'),
  });

  const { description, title } = CreateTaskBodySchema.parse(request.body);
  const userId = request.user.sub;

  const prismaTaskRepository = new PrismaTaskRepository();
  const userRepository = new PrismaUserRepository();
  const createTask = new CreateTaskServices(
    prismaTaskRepository,
    userRepository
  );
  const { task } = await createTask.execute({
    description,
    title,
    userId,
  });
  console.log(task, 'task');
  return reply.status(201).send({ task });
}
