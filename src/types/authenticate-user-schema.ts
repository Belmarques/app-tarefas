import z from 'zod';

export const authenticateResponse = z.object({
  token: z.string(),
});
