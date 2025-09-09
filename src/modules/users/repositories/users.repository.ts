import { Injectable } from '@nestjs/common';
import { PrismaService } from 'src/shared/prisma/prisma.service';
import { UserCreateRequestDto } from '../dtos/create/user-create-request.dto';
import * as bcrypt from 'bcrypt';
import { Prisma, User } from '@prisma/client';
import { UserUpdateRequestDto } from '../dtos/update/user-update-request.dto';

@Injectable()
export class UsersRepository {
  constructor(private readonly prisma: PrismaService) {
    this.prisma = prisma;
  }
  async getUsers({
    limit,
    cursor,
  }: {
    limit: number;
    cursor: string;
  }): Promise<User[]> {
    return this.prisma.user.findMany({
      take: limit + 1,
      cursor: cursor ? { id: cursor } : undefined,
      orderBy: {
        createdAt: 'asc',
      },
    });
  }

  async getUser(id: string) {
    return this.prisma.user.findUnique({
      where: {
        id,
      },
    });
  }

  async createUser(userCreateDto: UserCreateRequestDto): Promise<User> {
    const hashPassword = await bcrypt.hash(userCreateDto.password, 12);
    const data: Prisma.UserUncheckedCreateInput = {
      ...userCreateDto,
      password: hashPassword,
    };

    return await this.prisma.user.create({ data });
  }

  async updateUser(
    id: string,
    userUpdateDto: UserUpdateRequestDto,
  ): Promise<User | null> {
    let hashPassword = '';
    if (userUpdateDto.password) {
      hashPassword = await bcrypt.hash(userUpdateDto.password, 12);
    } else {
      hashPassword = userUpdateDto.password;
    }

    const data: Prisma.UserUncheckedUpdateInput = {
      ...userUpdateDto,
      password: hashPassword,
    };
    return await this.prisma.user.update({
      where: {
        id,
      },
      data,
    });
  }

  async deleteUser(id: string): Promise<User | null> {
    return await this.prisma.user.delete({
      where: {
        id,
      },
    });
  }
}
