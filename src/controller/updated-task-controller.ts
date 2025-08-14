import type { FastifyReply, FastifyRequest } from 'fastify';
import z from 'zod';
import { PrismaTaskRepository } from '../repositories/prisma/prisma-task-repository';
import { UpdateTaskServices } from '../services/update-task-services';

export async function updateTaskController(
  request: FastifyRequest,
  reply: FastifyReply
) {
  const userId = request.user.sub;
  const idSchema = z.object({
    id: z.string(),
  });
  const bodySchema = z.object({
    title: z.string().min(1),
    description: z.string().min(1),
  });
  const { id } = idSchema.parse(request.params);
  const { description, title } = bodySchema.parse(request.body);

  const prismaTaskRepository = new PrismaTaskRepository();
  const updateTask = new UpdateTaskServices(prismaTaskRepository);
  const { task } = await updateTask.execute({
    id,
    userId,
    description,
    title,
  });

  return reply.status(200).send({ task });
}
