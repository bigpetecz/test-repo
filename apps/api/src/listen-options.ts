export function getListenOptions(env: NodeJS.ProcessEnv): {
  host: string;
  port: number;
} {
  const host = env['HOST'] || '127.0.0.1';
  const port = Number(env['PORT'] || 3000);

  if (!Number.isInteger(port) || port < 0 || port > 65_535) {
    throw new RangeError('PORT must be an integer from 0 to 65535.');
  }

  return { host, port };
}
