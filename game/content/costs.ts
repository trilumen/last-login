// One place to tune how fast the shutdown clock moves.
// Time passes only when Owen does something. Nothing ticks while he stares at the screen.

export const START_ISO = '2026-12-10T21:40';
/** Story minutes from boot until OurSpace goes dark. About seven days. */
export const SHUTDOWN_MINUTES = 7 * 24 * 60;

export const COSTS = {
  look: 3,
  openApp: 4,
  openPage: 6,
  readFile: 8,
  readLog: 10,
  search: 8,
  wrongPassword: 2,
  crackPassword: 18,
  text: 3,
} as const;

export type CostKey = keyof typeof COSTS;

export function formatRemaining(elapsed: number): string {
  const left = Math.max(0, SHUTDOWN_MINUTES - elapsed);
  const d = Math.floor(left / (60 * 24));
  const h = Math.floor((left % (60 * 24)) / 60);
  const m = left % 60;
  if (left === 0) return '0m';
  if (d > 0) return `${d}d ${h}h`;
  if (h > 0) return `${h}h ${m}m`;
  return `${m}m`;
}

export function shutdownLine(elapsed: number, frozen: boolean): string {
  if (frozen) return `OurSpace will be shutting down in ${formatRemaining(elapsed)} · clock stopped`;
  if (elapsed >= SHUTDOWN_MINUTES) return 'OurSpace is offline';
  return `OurSpace will be shutting down in ${formatRemaining(elapsed)}`;
}
