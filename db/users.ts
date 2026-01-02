import {
  boolean,
  integer,
  pgEnum,
  pgTable,
  timestamp,
  uniqueIndex,
  varchar,
} from 'drizzle-orm/pg-core';

export enum Roles {
  ADMIN = 'ADMIN',
  USER = 'USER',
}

export const RoleEnum = pgEnum('role', [Roles.ADMIN, Roles.USER]);

export const usersTable = pgTable(
  'users',
  {
    id: integer().primaryKey().generatedAlwaysAsIdentity(),
    clerkId: varchar('clerk_id').notNull(),
    name: varchar('name').notNull(),
    email: varchar('email').notNull().unique(),
    role: RoleEnum('role').default(Roles.USER),
    dateCreated: timestamp('date_created').defaultNow(),
    customerId: varchar('customer_id'),
  },
  table => [
    uniqueIndex('clerk_id_idx').on(table.clerkId),
    uniqueIndex('customer_id_idx').on(table.customerId),
  ]
);

export type SelectUser = typeof usersTable.$inferSelect;
export type TRoleEnum = (typeof RoleEnum.enumValues)[number];
