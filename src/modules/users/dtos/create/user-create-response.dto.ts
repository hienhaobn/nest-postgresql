import { Exclude, Expose } from 'class-transformer';

export class UserCreateResponseDto {
  @Expose()
  id: string;
  @Expose()
  name: string;
  @Expose()
  email: string;
  @Exclude()
  password: string;

  constructor(partial: Partial<UserCreateResponseDto>) {
    Object.assign(this, partial);
  }
}
