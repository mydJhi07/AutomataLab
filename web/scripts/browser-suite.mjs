import { spawn } from 'node:child_process';
import { once } from 'node:events';
import { preview } from 'vite';

const server = await preview({
  base: '/AutomataLab/',
  preview: { host: '127.0.0.1', port: 0, strictPort: true },
});
const address = server.httpServer.address();
try {
  const url = 'http://127.0.0.1:' + address.port + '/AutomataLab/';
  const scripts =
    process.argv.length > 2
      ? process.argv.slice(2)
      : ['home.browser', 'reader.browser', 'labs.browser', 'curriculum.browser', 'english.browser'];
  for (const name of scripts) {
    if (
      ![
        'home.browser',
        'reader.browser',
        'labs.browser',
        'curriculum.browser',
        'english.browser',
        'quality',
      ].includes(name)
    )
      throw Error('Unknown suite ' + name);
    const child = spawn(process.execPath, ['scripts/' + name + '.mjs'], {
      stdio: 'inherit',
      env: { ...process.env, AUTOMATALAB_PREVIEW: url },
    });
    const [code] = await once(child, 'exit');
    if (code !== 0) throw Error(name + ' failed with exit ' + code);
  }
} finally {
  await server.close();
}
