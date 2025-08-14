import type { FastifyReply, FastifyRequest } from 'fastify';
import z from 'zod';
import { PrismaUserRepository } from '../repositories/prisma/prisma-user-respository';
import { AuthenticateUserServices } from '../services/authenticate-user-services';
export const authenticateBodySchema = z.object({
  email: z.string().email(),
  password: z.string().min(6),
});
export async function authenticateUserController(
  request: FastifyRequest,
  reply: FastifyReply
) {
  const { email, password } = authenticateBodySchema.parse(request.body);

  const userRepository = new PrismaUserRepository();
  const authenticate = new AuthenticateUserServices(userRepository);
  const { user } = await authenticate.execute({
    email,
    password,
  });
  const token = await reply.jwtSign({
    sub: user.id,
  });
  return reply.status(200).send({ token });
}
