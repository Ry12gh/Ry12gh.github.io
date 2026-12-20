const { spawnSync } = require('node:child_process');
const path = require('node:path');

const root = __dirname;
const git = 'E:\\02_软件\\git\\Git\\cmd\\git.exe';
const env = { ...process.env, HOME: process.env.USERPROFILE || process.env.HOME || '' };

function gitRun(args) {
  const result = spawnSync(git, args, { cwd: root, env, stdio: 'inherit' });
  if (result.error) throw result.error;
  return result.status ?? 1;
}

try {
  if (gitRun(['add', '-A']) !== 0) process.exit(1);
  const diff = spawnSync(git, ['diff', '--cached', '--quiet'], { cwd: root, env });
  if (diff.status === 0) {
    console.log('Qexo publish: no changes');
    process.exit(0);
  }
  if (gitRun(['commit', '-m', 'Update by Qexo']) !== 0) process.exit(1);

  let pushed = false;
  for (let attempt = 1; attempt <= 3 && !pushed; attempt += 1) {
    if (gitRun(['push', 'origin', 'source']) === 0) pushed = true;
  }
  if (!pushed) process.exit(1);
  console.log('Qexo publish: source pushed. GitHub Actions will build and deploy.');
} catch (error) {
  console.error(error);
  process.exit(1);
}
