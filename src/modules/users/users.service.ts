import { Injectable } from '@nestjs/common';
import { UserCreateRequestDto } from './dtos/create/user-create-request.dto';
import { UserCreateResponseDto } from './dtos/create/user-create-response.dto';
import { UsersRepository } from './repositories/users.repository';
import { UserUpdateRequestDto } from './dtos/update/user-update-request.dto';
import { UserUpdateResponseDto } from './dtos/update/user-create-response.dto';

@Injectable()
export class UsersService {
  constructor(private readonly usersRepository: UsersRepository) {
    this.usersRepository = usersRepository;
  }
  async getUsers(): Promise<UserCreateResponseDto[]> {
    const users = await this.usersRepository.getUsers();
    return users.map((user) => new UserCreateResponseDto(user));
  }

  async getUser(id: string): Promise<UserCreateResponseDto | null> {
    const user = await this.usersRepository.getUser(id);
    return user ? new UserCreateResponseDto(user) : null;
  }

  async createUser(
    userCreateDto: UserCreateRequestDto,
  ): Promise<UserCreateResponseDto> {
    const user = await this.usersRepository.createUser(userCreateDto);
    return new UserCreateResponseDto(user);
  }

  async updateUser(
    id: string,
    userUpdateDto: UserUpdateRequestDto,
  ): Promise<UserUpdateResponseDto | null> {
    const user = await this.usersRepository.updateUser(id, userUpdateDto);
    return user ? new UserUpdateResponseDto(user) : null;
  }

  async deleteUser(id: string): Promise<UserCreateResponseDto | null> {
    const user = await this.usersRepository.deleteUser(id);
    return user ? new UserCreateResponseDto(user) : null;
  }
}
