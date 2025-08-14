import type { FastifyReply, FastifyRequest } from 'fastify';
import z from 'zod';
import { PrismaUserRepository } from '../repositories/prisma/prisma-user-respository';
import { CreateUserServices } from '../services/create-user-services';

export async function createUserController(
  request: FastifyRequest,
  reply: FastifyReply
) {
  const createUserBodySchema = z.object({
    name: z.string(),
    email: z.string().email(),
    password: z.string().min(6),
  });
  const { email, name, password } = createUserBodySchema.parse(request.body);

  const userRepository = new PrismaUserRepository();
  const createUser = new CreateUserServices(userRepository);
  await createUser.execute({
    name,
    email,
    password,
  });

  return reply.status(201).send({ message: 'create User' });
}
