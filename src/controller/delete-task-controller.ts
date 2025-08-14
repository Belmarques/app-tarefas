import type { FastifyReply, FastifyRequest } from 'fastify';
import z from 'zod';
import { PrismaTaskRepository } from '../repositories/prisma/prisma-task-repository';
import { DeleteTaskServices } from '../services/delete-task-services';

export async function deleteTaskController(
  request: FastifyRequest,
  reply: FastifyReply
) {
  const userId = request.user.sub;
  const idSchema = z.object({
    id: z.string(),
  });
  const { id } = idSchema.parse(request.params);

  const prismaTaskRepository = new PrismaTaskRepository();
  const deleteTask = new DeleteTaskServices(prismaTaskRepository);
  const { message } = await deleteTask.execute({
    id,
    userId,
  });

  return reply.status(204).send({ message });
}
