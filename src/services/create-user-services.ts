import { hash } from 'bcryptjs';
import type { User } from '../generated/prisma';
import type { UserRepository } from '../repositories/user-repository';
import { UserAlreadyExistsError } from './error/http-mapper-error';

interface userServicesRequest {
  name: string;
  email: string;
  password: string;
}
interface userServicesResponse {
  user: User;
}

export class CreateUserServices {
  constructor(private userRepository: UserRepository) {}

  async execute({
    name,
    email,
    password,
  }: userServicesRequest): Promise<userServicesResponse> {
    const hash_password = await hash(password, 6);
    const alreadyUserEmail = await this.userRepository.findByEmail(email);
    if (alreadyUserEmail) {
      throw new UserAlreadyExistsError();
    }
    const user = await this.userRepository.create({
      name,
      email,
      password: hash_password,
    });
    return { user };
  }
}
