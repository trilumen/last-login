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

function flat(input: string): string {
  return input.trim().toLowerCase().replace(/[\s._+\-/]/g, '');
}

export function checkPic(input: string): { ok: boolean; nudge: string } {
  const v = flat(input);
  if (v === 'rawr2006xo') return { ok: true, nudge: '' };
  if (v.includes('rawr')) return { ok: false, nudge: 'Right animal. The email has the year and the xo.' };
  return { ok: false, nudge: 'PicBucket says no. The reminder in Coldmail has the password in plain text. That is how 2006 worked.' };
}

export function checkDiary(input: string): { ok: boolean; nudge: string } {
  const v = flat(input);
  if (v === 'dontletthemeteorsbite') return { ok: true, nudge: '' };
  if (v.includes('meteor')) return { ok: false, nudge: 'That is the shape of it. The deleted note has the whole sentence, no spaces.' };
  return { ok: false, nudge: 'LiveDiary does not know that one. The username on this computer is paper_lanterns. The password is a goodnight.' };
}

export function checkRazr(input: string): { ok: boolean; nudge: string } {
  const v = input.trim();
  if (v === '7399') return { ok: true, nudge: '' };
  if (v.toLowerCase() === 'rexy') return { ok: false, nudge: 'That is the sticker. The lock wants the T9 numbers. R is 7, E is 3, X is 9, Y is 9.' };
  return { ok: false, nudge: 'The Razr stays locked. Four digits. The sticker says who.' };
}

export function checkAlbum(input: string): { ok: boolean; nudge: string } {
  const v = flat(input);
  if (v === 'insurance') return { ok: true, nudge: '' };
  if (v.includes('dont')) return { ok: false, nudge: 'That is the album name. The draft says what the password is.' };
  return { ok: false, nudge: 'The album dont stays shut. An unsent text names the word.' };
}

export function checkRexZip(input: string): { ok: boolean; nudge: string } {
  const v = flat(input);
  if (v === '11021013') return { ok: true, nudge: '' };
  if (v === '1102' || v === '1013') return { ok: false, nudge: 'Half of it. His birthday, then the night she left. Eight digits.' };
  return { ok: false, nudge: 'rex.zip stays shut. The ID3 comment on Porchlight says whose birthday, and which night.' };
}

export function checkYear(input: string): { ok: boolean; nudge: string } {
  const v = flat(input);
  if (v === 'therizinosaurus') return { ok: true, nudge: '' };
  if (v.includes('rex') || v.includes('trex') || v.includes('raptor')) {
    return { ok: false, nudge: 'He was nine and he already had a favorite that was not a T-rex. Claws like wolverine. It is on his page.' };
  }
  return { ok: false, nudge: 'TheYearbook wants the security answer. Favorite dinosaur. The kid page says it.' };
}

export function checkPet(input: string): { ok: boolean; nudge: string } {
  const v = input.trim().toLowerCase().replace(/\./g, '').replace(/\s+/g, ' ');
  if (v === 'mr bojangles' || v === 'mrbojangles' || v === 'mister bojangles' || v === 'bojangles') {
    return { ok: true, nudge: '' };
  }
  return { ok: false, nudge: 'That is not the answer she stored in 2006.' };
}
