import z from 'zod';

export const createUserSchema = z.object({
  name: z.string(),
  email: z.string().email(),
  password: z.string().min(6),
});
export const CreateUserResponseSchema = z.object({
  message: z.string(),
});
