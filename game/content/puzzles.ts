export function checkOs(input: string): { ok: boolean; nudge: string } {
  const v = input.trim().toLowerCase();
  if (v === 'lilrex') return { ok: true, nudge: '' };
  if (v === 'lil rex' || v === 'lil-rex') return { ok: false, nudge: 'Lowercase, no spaces. The hint said so.' };
  if (v === 'rex' || v === 'rexy' || v === 'lilrexy') return { ok: false, nudge: "She didn't say Rex. She said her #1." };
  if (v.includes('dino') || v.includes('trex') || v.includes('t-rex')) {
    return { ok: false, nudge: "That's what he is. Not what she called him." };
  }
  if (v === 'password' || v === 'dani') return { ok: false, nudge: 'Look at the corkboard. The hint is about a person.' };
  return { ok: false, nudge: "The computer doesn't know that one." };
}

export function checkSpace(input: string): { ok: boolean; nudge: string } {
  const v = input.trim().toLowerCase().replace(/[\s/+_-]/g, '');
  if (v === 'porchlight1102') return { ok: true, nudge: '' };
  if (v.startsWith('porchlight')) return { ok: false, nudge: "That's the song. The numbers are a birthday: month, then day." };
  if (v.includes('1102')) return { ok: false, nudge: 'The birthday is right. The word is the song, one word, from her profile.' };
  if (v.includes('lamplight')) return { ok: false, nudge: "That's the band. The sticky says the song. One word." };
  if (v.includes('porch')) return { ok: false, nudge: 'Almost the song. One word, the way she wrote it in her Music field.' };
  return { ok: false, nudge: 'OurSpace says no. One word from the song, then his birthday.' };
}

export function checkZip(input: string): { ok: boolean; nudge: string } {
  const v = input.trim().toLowerCase().replace(/[\s._-]/g, '');
  if (v === 'mari0819' || v === '0819' || v === 'aug19' || v === 'august19') return { ok: true, nudge: '' };
  if (v.includes('mari')) return { ok: false, nudge: 'Right person. Her birthday is on her profile, month then day.' };
  return { ok: false, nudge: 'The zip stays shut. The comment says who, and her page says when.' };
}

export function checkPet(input: string): { ok: boolean; nudge: string } {
  const v = input.trim().toLowerCase().replace(/\./g, '').replace(/\s+/g, ' ');
  if (v === 'mr bojangles' || v === 'mrbojangles' || v === 'mister bojangles' || v === 'bojangles') {
    return { ok: true, nudge: '' };
  }
  return { ok: false, nudge: 'That is not the answer she stored in 2006.' };
}
