import 'dotenv/config';

export function requiredEnv(name: string): string {
  const value = process.env[name]?.trim();
  if (!value) {
    throw new Error(`Missing required environment variable: ${name}`);
  }
  return value;
}

export function requiredUrl(name: string): string {
  const value = requiredEnv(name);
  let url: URL;
  try {
    url = new URL(value);
  } catch {
    throw new Error(`Environment variable ${name} must be an absolute URL`);
  }
  if (url.protocol !== 'https:' && url.protocol !== 'http:') {
    throw new Error(`Environment variable ${name} must use HTTP or HTTPS`);
  }
  return url.toString();
}

export function assignmentUrl(path: string, tokenName: string): string {
  const url = new URL(path, requiredEnv('BASE_URL'));
  url.searchParams.set('a', requiredEnv(tokenName));
  return url.toString();
}