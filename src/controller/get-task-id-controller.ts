import type { FastifyReply, FastifyRequest } from 'fastify';
import z from 'zod';
import { PrismaTaskRepository } from '../repositories/prisma/prisma-task-repository';
import { GetTaskIdServices } from '../services/get-task-id-services';

export async function getTaskIdController(
  request: FastifyRequest,
  reply: FastifyReply
) {
  const getIdSchema = z.object({
    id: z.string().uuid(),
  });
  const { id } = getIdSchema.parse(request.params);

  const prismaTaskRepository = new PrismaTaskRepository();
  const getTask = new GetTaskIdServices(prismaTaskRepository);
  const { tasks } = await getTask.execute({
    id,
  });

  return reply.status(200).send({ tasks });
}
