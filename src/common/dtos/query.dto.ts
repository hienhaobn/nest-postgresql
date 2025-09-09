import { ApiProperty } from '@nestjs/swagger';
import { Type } from 'class-transformer';
import { IsNumber, IsOptional, IsUUID } from 'class-validator';

export const DEFAULT_PAGE_SIZE = 10;

export class QueryDto {
  @ApiProperty({
    type: Number,
    name: 'limit',
    example: 10,
    required: false,
    description: 'Set to get the number of records.',
  })
  @Type(() => Number)
  @IsOptional()
  @IsNumber()
  limit: number = DEFAULT_PAGE_SIZE;

  @ApiProperty({
    type: String,
    example: '1b8b05bb-5273-4012-b520-8657b0b90874',
    name: 'cursor',
    required: false,
    description: 'Set to get the number of records after this cursor.',
  })
  @IsOptional()
  @IsUUID()
  cursor: string;
}
