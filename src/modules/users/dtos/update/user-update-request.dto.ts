import { ApiProperty } from '@nestjs/swagger';
import { IsOptional, IsString, MinLength } from 'class-validator';

export class UserUpdateRequestDto {
  @IsString()
  @IsOptional()
  @ApiProperty({
    description: 'The name of the user',
  })
  name: string;

  @IsString()
  @IsOptional()
  @MinLength(8)
  @ApiProperty({
    description: 'The password of the user',
  })
  password: string;
}
