const { spawnSync } = require('node:child_process');
const path = require('node:path');

const root = __dirname;
const nodeDir = 'E:\\新建文件夹';
const gitDir = 'E:\\02_软件\\git\\Git\\cmd';
const hexoBin = path.join(root, 'node_modules', 'hexo', 'bin', 'hexo');

const env = { ...process.env };
const pathKey = Object.keys(env).find((key) => key.toLowerCase() === 'path') || 'Path';
env[pathKey] = `${nodeDir};${gitDir};${env[pathKey] || ''}`;
env.HOME = process.env.USERPROFILE || process.env.HOME || '';

for (const args of [['generate'], ['deploy']]) {
  const result = spawnSync(process.execPath, [hexoBin, ...args], {
    cwd: root,
    env,
    stdio: 'inherit',
  });
  if (result.error) {
    console.error(result.error.message);
    process.exit(1);
  }
  if (result.status !== 0) process.exit(result.status ?? 1);
}

console.log('\nPublished: https://ry12gh.github.io/');
