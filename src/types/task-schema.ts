import z from 'zod';

export const CreateTaskResponseSchema = z.object({
  title: z.string(),
  description: z.string(),
  id: z.string(),
  completed: z.boolean(),
  userId: z.string(),
});
// task: {
//title: string;
//description: string;
//id: string;
//completed: boolean;
//userId: string;
//}
