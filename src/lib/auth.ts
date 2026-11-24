import 'server-only';
import { cookies } from 'next/headers';
import { createHash, randomBytes } from 'node:crypto';
import { prisma } from './prisma';

const COOKIE = 'gearhub_session';
const MAX_AGE = 60 * 60 * 24 * 14;
function digest(token: string) { return createHash('sha256').update(token).digest('hex'); }
export async function currentUser() {
  const token = (await cookies()).get(COOKIE)?.value;
  if (!token) return null;
  const session = await prisma.session.findUnique({ where: { tokenHash: digest(token) }, include: { user: { select: { id: true, name: true, email: true, role: true } } } });
  if (!session || session.expiresAt <= new Date()) return null;
  return session.user;
}
export async function createSession(userId: string) {
  const token = randomBytes(32).toString('hex');
  await prisma.session.create({ data: { tokenHash: digest(token), userId, expiresAt: new Date(Date.now() + MAX_AGE * 1000) } });
  (await cookies()).set(COOKIE, token, { httpOnly: true, sameSite: 'lax', secure: process.env.NODE_ENV === 'production', path: '/', maxAge: MAX_AGE });
}
export async function destroySession() {
  const jar = await cookies();
  const token = jar.get(COOKIE)?.value;
  if (token) await prisma.session.deleteMany({ where: { tokenHash: digest(token) } });
  jar.delete(COOKIE);
}
export async function requireAdmin() {
  const user = await currentUser();
  return user?.role === 'ADMIN' ? user : null;
}
