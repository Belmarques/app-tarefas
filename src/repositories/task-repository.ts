import type { Prisma, Task } from '../generated/prisma';
import type { FindUserTaskParams } from '../types/find-user-task-params';
import type { UpdateTaskParams } from '../types/uptade-task';

export interface TaskRepository {
  create(data: Prisma.TaskUncheckedCreateInput): Promise<Task>;
  findTaskId(id: string): Promise<Task | null>;
  findUserTask({
    userId,
    endDate,
    search,
    startDate,
    status,
    page,
  }: FindUserTaskParams): Promise<Task[]>;
  findTaskUser(id: string, userId: string): Promise<Task>;
  save({ id, status, userId }: UpdateTaskParams): Promise<Task>;
  updatedTask(title: string, description: string, id: string): Promise<Task>;
  delete(id: string): Promise<void>;
}
