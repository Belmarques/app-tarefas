import { compare } from 'bcryptjs';
import type { User } from '../generated/prisma';
import type { UserRepository } from '../repositories/user-repository';
import { UnauthorizedError } from './error/http-mapper-error';

interface userServicesRequest {
  email: string;
  password: string;
}
interface userServicesResponse {
  user: User;
}

export class AuthenticateUserServices {
  constructor(private userRepository: UserRepository) {}

  async execute({
    email,
    password,
  }: userServicesRequest): Promise<userServicesResponse> {
    const user = await this.userRepository.findByEmail(email);
    if (!user) {
      throw new UnauthorizedError();
    }
    const validPassword = await compare(password, user.password);
    if (!validPassword) {
      throw new UnauthorizedError();
    }
    return { user };
  }
}
