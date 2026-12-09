// Starts the local test chain (ganache 7, options in ./ganache-options.js) on
// 127.0.0.1:8544, runs the given command, then stops the chain and exits with the
// command's exit code. Without a command, keeps the chain running until Ctrl+C.
//
//   node test/utils/run-with-ganache.js lerna run test
//
// Replaces run-with-testrpc and ganache-cli 6.12.2 (deprecated; it bundles a
// vulnerable cross-spawn that npm overrides cannot reach).
'use strict';

const { spawn } = require('child_process');
// ganache is a devDependency of each package (lerna hoists it to the root
// node_modules); look it up from the calling package first, then from here.
const ganache = require(require.resolve('ganache', { paths: [process.cwd(), __dirname] }));
const options = require('./ganache-options');

const HOST = '127.0.0.1';
const PORT = 8544;

async function main() {
  const [command, ...args] = process.argv.slice(2);
  const server = ganache.server(options);
  await server.listen(PORT, HOST);
  console.log(
    `Test chain listening on http://${HOST}:${PORT} (chain id ${options.chain.chainId}, network id ${options.chain.networkId})`,
  );

  let stopping = false;
  const stop = async (code) => {
    if (stopping) return;
    stopping = true;
    try {
      await server.close();
    } finally {
      process.exit(code);
    }
  };

  if (command === undefined) {
    process.on('SIGINT', () => stop(0));
    process.on('SIGTERM', () => stop(0));
    return;
  }

  const child = spawn(command, args, { stdio: 'inherit', shell: process.platform === 'win32' });
  const forward = (signal) => child.kill(signal);
  process.on('SIGINT', forward);
  process.on('SIGTERM', forward);
  child.on('error', (err) => {
    console.error(`Could not start "${command}": ${err.message}`);
    stop(1);
  });
  child.on('exit', (code, signal) => stop(code === null ? (signal ? 1 : 0) : code));
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
