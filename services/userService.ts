import 'server-only';

import { db } from '@/db/db';
import { usersTable } from '@/db/users';
import { eq } from 'drizzle-orm';

export const getUserByCustomerId = async (customerId: string) => {
  const users = await db
    .select()
    .from(usersTable)
    .where(eq(usersTable.customerId, customerId));
  return users[0];
};

export const createUser = async (
  userId: string,
  email: string,
  name: string
) => {
  const [user] = await db
    .insert(usersTable)
    .values({ clerkId: userId, email, name })
    .returning();
  return user;
};
