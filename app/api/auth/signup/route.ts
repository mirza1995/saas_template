import { getUser } from '@/actions/usersActions';
import { createUser } from '@/services/userService';
import { UserJSON } from '@clerk/nextjs/server';
import { NextRequest, NextResponse } from 'next/server';
import { verifyWebhook } from '@clerk/nextjs/webhooks';

export async function POST(request: NextRequest) {
  const evt = await verifyWebhook(request);
  const { id, first_name, last_name, email_addresses } = evt.data as UserJSON;

  const email = email_addresses[0]?.email_address;
  const userFullName = `${first_name || 'Unknown'} ${last_name || ''}`;

  if (id && email) {
    const user = await getUser(id);
    if (!user) {
      await createUser(id, email, userFullName);
      console.info('New user created.');
    }
  }

  return NextResponse.json({ message: 'User signed in successfully' });
}
