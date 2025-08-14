import type { FastifyReply, FastifyRequest } from 'fastify';
import z from 'zod';
import { PrismaTaskRepository } from '../repositories/prisma/prisma-task-repository';
import { UpdateTaskStatusServices } from '../services/completed-task-services';

export async function updateTaskStatusController(
  request: FastifyRequest,
  reply: FastifyReply
) {
  const userId = request.user.sub;
  const idSchema = z.object({
    id: z.string(),
  });
  const taskBodySchema = z.object({
    status: z.enum(['COMPLETED', 'INCOMPLETE', 'PENDING']),
  });
  const { id } = idSchema.parse(request.params);
  const { status } = taskBodySchema.parse(request.body);

  const prismaTaskRepository = new PrismaTaskRepository();
  const updatedTask = new UpdateTaskStatusServices(prismaTaskRepository);
  const taskUpdated = await updatedTask.execute({
    id,
    status,
    userId,
  });

  return reply.status(200).send({ task: taskUpdated.task });
}
