import { getSecretValue } from '@common/utilities/helpers/secrets.helper';
import { Logger } from '@nestjs/common';

export async function syncWithPostman(document: unknown) {
  const logger = new Logger('Postman');
  const apiKey = await getSecretValue('POSTMAN_API_KEY');
  const specId = await getSecretValue('POSTMAN_SPEC_ID');
  const specFilePath = await getSecretValue('POSTMAN_SPEC_FILE_PATH');

  if (!apiKey || !specId || !specFilePath) return;

  const headers = {
    'x-api-key': apiKey,
    'Content-Type': 'application/json',
  };

  const updateRes = await fetch(
    `https://api.postman.com/specs/${specId}/files/${specFilePath}`,
    {
      method: 'PATCH',
      headers,
      body: JSON.stringify({ content: JSON.stringify(document) }),
    },
  );
  if (!updateRes.ok) throw new Error(`Spec upload failed: ${updateRes.status}`);

  logger.log('Postman spec synced automatically');
}
