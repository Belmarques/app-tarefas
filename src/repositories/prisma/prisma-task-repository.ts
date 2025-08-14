import type { Prisma, Task } from '../../generated/prisma';
import prisma from '../../lib/prisma';
import {
  NotFoundError,
  UnauthorizedError,
} from '../../services/error/http-mapper-error';
import type { FindUserTaskParams } from '../../types/find-user-task-params';
import type { UpdateTaskParams } from '../../types/uptade-task';
import type { TaskRepository } from '../task-repository';

export class PrismaTaskRepository implements TaskRepository {
  async create(data: Prisma.TaskUncheckedCreateInput): Promise<Task> {
    const task = await prisma.task.create({
      data,
    });
    return task;
  }
  async findUserTask({
    userId,
    endDate,
    search,
    startDate,
    status,
    page,
  }: FindUserTaskParams): Promise<Task[]> {
    const tasks = await prisma.task.findMany({
      where: {
        userId,
        ...(status && { completed: status }),
        ...(search && { title: { contains: search, mode: 'insensitive' } }),
        ...(startDate &&
          endDate && {
            createdAt: {
              gte: startDate,
              lte: endDate,
            },
          }),
      },
      take: 20,
      skip: (page - 1) * 20,
      orderBy: { createdAt: 'desc' },
    });
    return tasks;
  }
  async save({ id, status, userId }: UpdateTaskParams): Promise<Task> {
    const task = await prisma.task.findFirst({
      where: { id, userId },
    });
    if (!task) {
      throw new NotFoundError();
    }

    return prisma.task.update({
      where: { id },
      data: { completed: status },
    });
  }
  async delete(id: string): Promise<void> {
    await prisma.task.delete({
      where: { id },
    });
  }
  async findTaskId(id: string): Promise<Task | null> {
    const task = await prisma.task.findUnique({
      where: {
        id,
      },
    });
    if (!task) {
      throw new NotFoundError('Task not Found');
    }
    return task;
  }
  async findTaskUser(id: string, userId: string): Promise<Task> {
    const task = await prisma.task.findFirst({
      where: {
        id,
        userId,
      },
    });
    if (!task) {
      throw new UnauthorizedError('Task not found or not Autorized');
    }
    return task;
  }
  async updatedTask(
    title: string,
    description: string,
    id: string
  ): Promise<Task> {
    const task = await prisma.task.update({
      where: {
        id,
      },
      data: {
        title,
        description,
      },
    });
    return task;
  }
}
