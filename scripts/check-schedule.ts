import { assertCriticalSafe } from '../game/content/schedule';

const problems = assertCriticalSafe();
if (problems.length) {
  console.error(problems.join('\n'));
  process.exit(1);
}
console.log('critical profiles stay. top 8 links resolve.');
