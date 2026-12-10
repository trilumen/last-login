import type { Profile } from './types';
import { PROFILES, profileById } from './profiles';

export function isDeleted(profile: Profile, elapsed: number): boolean {
  if (profile.critical) return false;
  if (profile.deletesAtMinute == null) return false;
  return elapsed >= profile.deletesAtMinute;
}

export function visibleDeletion(profile: Profile, elapsed: number): boolean {
  return !profile.critical && profile.deletesAtMinute != null && elapsed >= profile.deletesAtMinute;
}

/** Profiles whose deletion should toast when the clock crosses their minute. Minute 0 is already gone. */
export function freshlyDeleted(elapsed: number, noticed: string[]): Profile[] {
  return PROFILES.filter((p) => {
    if (p.critical || p.deletesAtMinute == null || p.deletesAtMinute <= 0) return false;
    if (noticed.includes(p.id)) return false;
    return elapsed >= p.deletesAtMinute;
  });
}

export function assertCriticalSafe(): string[] {
  const problems: string[] = [];
  for (const p of PROFILES) {
    if (p.critical && p.deletesAtMinute != null) problems.push(`${p.id} is critical and scheduled for deletion`);
    for (const id of p.top8 ?? []) {
      if (!profileById(id)) problems.push(`${p.id} top 8 links missing profile ${id}`);
    }
  }
  const dani = profileById('danirawrrr');
  if (!dani?.critical) problems.push('dani is not critical');
  for (const id of dani?.top8 ?? []) {
    const friend = profileById(id);
    if (friend && !friend.critical) problems.push(`dani's top 8 includes ${id}, who is not marked critical`);
  }
  return problems;
}
