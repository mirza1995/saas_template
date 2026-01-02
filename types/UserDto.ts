import { Roles, SelectUser, TRoleEnum } from '@/db/users';

export interface UserDto {
  id: string;
  name: string;
  email: string;
  role: TRoleEnum;
}

export function toUserDto(user: SelectUser): UserDto {
  return {
    id: user.clerkId,
    name: user.name,
    email: user.email,
    role: user.role ?? Roles.USER,
  };
}
