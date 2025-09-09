import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Post,
  Put,
  Query,
} from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';
import { UserCreateRequestDto } from './dtos/create/user-create-request.dto';
import { UsersService } from './users.service';
import { UserUpdateRequestDto } from './dtos/update/user-update-request.dto';
import { ApiPaginatedResponse } from 'src/common/dtos/openapi.response.dto';
import { UserCreateResponseDto } from './dtos/create/user-create-response.dto';
import { QueryDto } from 'src/common/dtos/query.dto';

@ApiTags('users')
@Controller('users')
export class UsersController {
  constructor(private readonly usersService: UsersService) {}

  @ApiPaginatedResponse(UserCreateResponseDto)
  @Get()
  async getUsers(@Query() query: QueryDto) {
    const { limit, cursor } = query;

    return this.usersService.getUsers({ limit, cursor });
  }

  @Get(':id')
  getUser(@Param('id') id: string) {
    return this.usersService.getUser(id);
  }

  @Post()
  createUser(@Body() createUserDto: UserCreateRequestDto) {
    return this.usersService.createUser(createUserDto);
  }

  @Put(':id')
  updateUser(
    @Param('id') id: string,
    @Body() updateUserDto: UserUpdateRequestDto,
  ) {
    return this.usersService.updateUser(id, updateUserDto);
  }

  @Delete(':id')
  deleteUser(@Param('id') id: string) {
    return this.usersService.deleteUser(id);
  }
}
