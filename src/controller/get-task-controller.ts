import type { FastifyReply, FastifyRequest } from 'fastify';
import z from 'zod';
import { PrismaTaskRepository } from '../repositories/prisma/prisma-task-repository';
import { GetTaskServices } from '../services/get-task';

export async function getTaskController(
  request: FastifyRequest,
  reply: FastifyReply
) {
  const userId = request.user.sub;
  const filterQuerySchema = z.object({
    status: z.enum(['COMPLETED', 'INCOMPLETE', 'PENDING']).optional(),
    startDate: z.string().optional(),
    search: z.string().optional(),
    page: z.coerce.number().min(1).default(1),
  });
  const { status, startDate, search, page } = filterQuerySchema.parse(
    request.query
  );
  const startDateParsed = startDate ? new Date(startDate) : undefined;

  const prismaTaskRepository = new PrismaTaskRepository();
  const getTask = new GetTaskServices(prismaTaskRepository);
  const { tasks } = await getTask.execute({
    userId,
    search,
    startDate: startDateParsed,
    status,
    page,
  });

  return reply.status(200).send({ tasks });
}
