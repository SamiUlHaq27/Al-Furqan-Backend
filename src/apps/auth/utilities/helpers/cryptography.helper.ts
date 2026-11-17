import { createHash, randomUUID } from 'crypto';

export function hashPassword(password: string) {
  const salt = randomUUID();
  const value_to_hash = `${salt}:${password}`;
  const hash = createHash('sha256').update(value_to_hash).digest('hex');
  return `${salt}:${hash}`;
}

export function verifyPassword(
  actual_password: string,
  hashed_password: string,
) {
  const salt = hashed_password?.split(':')?.at(0);
  const hash = hashed_password?.split(':')?.at(1);

  const value_to_hash = `${salt}:${actual_password}`;
  const current_hash = createHash('sha256').update(value_to_hash).digest('hex');
  return current_hash === hash;
}
