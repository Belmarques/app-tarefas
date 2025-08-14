import type { Prisma, User } from '../generated/prisma';

export interface UserRepository {
  create(data: Prisma.UserCreateInput): Promise<User>;
  findByEmail(email: string): Promise<User | null>;
  findId(id: string): Promise<User | null>;
}
