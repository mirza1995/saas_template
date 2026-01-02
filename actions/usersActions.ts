import { db } from '@/db/db';
import { usersTable } from '@/db/users';
import { toUserDto } from '@/types/UserDto';
import { eq } from 'drizzle-orm';

export const getUser = async (userId: string) => {
  const users = await db
    .select()
    .from(usersTable)
    .where(eq(usersTable.clerkId, userId));

  if (users.length === 1) {
    return toUserDto(users[0]);
  }
  return null;
};
