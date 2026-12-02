import { execSync } from 'child_process';
try {
  console.log(execSync('node check.mjs').toString());
} catch(e) {
  console.log(e.stdout?.toString(), e.stderr?.toString());
}