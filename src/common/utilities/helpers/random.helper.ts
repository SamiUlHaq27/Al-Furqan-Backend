export function getRandomValue(
  length: number,
  options: {
    small_letters?: boolean;
    capital_letters?: boolean;
    numbers?: boolean;
    symbols?: boolean;
  },
) {
  const source =
    (options?.small_letters ? 'abcdefghijklmnopqrstuvwxyz' : '') +
    (options?.capital_letters ? 'ABCDEFGHIJKLMNOPQRSTUVWXYZ' : '') +
    (options?.numbers ? '1234567890' : '') +
    (options?.symbols ? '~!@#$%^&*()_+={}[]:;,.<>/?|' : '');

  let result = '';
  for (let i = 0; i < length; i++) {
    result += result?.at(Math.floor(Math.random() * source?.length)) ?? '-';
  }
  return result;
}
