import { EnvConfig } from '@common/utilities/types';

export async function getSecretValue<K extends keyof EnvConfig>(
  name: K,
): Promise<EnvConfig[K]> {
  const secret = process.env?.[name];
  if (!secret) throw new Error(`Secret '${name}' not found.`);

  return secret;
}
