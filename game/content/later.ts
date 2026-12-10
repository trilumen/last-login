// Everything after the free payoff. Placeholders use art keys already in the manifest.

import type { Shot } from './types';

export interface DeepMail {
  id: string;
  from: string;
  subject: string;
  body: string;
  /** Hidden until the unlock. */
  needsUnlock: boolean;
}

export const DEEP_MAIL: DeepMail[] = [
  {
    id: 'yearbook-welcome',
    needsUnlock: true,
    from: 'TheYearbook <welcome@theyearbook.com>',
    subject: 'Welcome to TheYearbook',
    body: 'Sept 26, 2006. TheYearbook is open to everyone, not just colleges. Danielle Mercer joined the same afternoon. A friend request from Jared Lindqvist arrived the next morning.',
  },
  {
    id: 'jared-add',
    needsUnlock: true,
    from: 'TheYearbook <notify@theyearbook.com>',
    subject: 'Jared Lindqvist added you',
    body: 'Sept 27, 2006. Jared Lindqvist wants to be friends. She accepted. His profile says he is 19 and in a band. Owen, reading it in 2026: he was nineteen. She was sixteen. That is the whole rumor, and it is not the crime.',
  },
  {
    id: 'picbucket',
    needsUnlock: true,
    from: 'PicBucket <reminders@picbucket.com>',
    subject: 'Your PicBucket password, as requested',
    body: 'She clicked "email me my password" in 2006 and the site sent it in plain text.\n\nUsername: danirawrrr\nPassword: rawr2006xo\n\nAlbums: public ones, and a private album named dont.',
  },
  {
    id: 'dsl',
    needsUnlock: true,
    from: 'Wren Lake DSL <support@wrenlakedsl.example>',
    subject: 'Welcome to your connection',
    body: 'Account: mercer. The house IP on the welcome sheet is 68.14.22.9. LiveDiary will show the same number on comments that came from this computer.',
  },
  {
    id: 'outside',
    needsUnlock: true,
    from: 'TheYearbook <notify@theyearbook.com>',
    subject: 'Jared Lindqvist sent you a message',
    body: 'Oct 13, 2006, 11:40 PM.\n\nJared: outside. lights off. hurry.',
  },
];

export interface LockedLog {
  id: string;
  with: string;
  when: string;
  lines: { who: string; text: string }[];
}

/** These stay inside stuff.zip until mari0819. */
export const ZIP_LOGS: LockedLog[] = [
  {
    id: 'mari-wade',
    with: 'marisolxsparkles',
    when: 'Sept 28, 2006 1:12 AM',
    lines: [
      { who: 'Mari', text: 'he said im mature 4 my age. he said dont tell my parents we talk. he said it like a compliment.' },
      { who: 'Dani', text: 'that is not a compliment. that is a grown man telling u to keep a secret. i saw it on ur screen. i saved it.' },
      { who: 'Mari', text: 'dont make it a thing. he books the shows. everybody likes him.' },
      { who: 'Dani', text: 'i like u more than i like everybody.' },
    ],
  },
  {
    id: 'creek',
    with: 'xNoOneKnowsx',
    when: 'Oct 8, 2006 9:04 PM',
    lines: [
      { who: 'xNoOneKnowsx', text: 'nice pics on picbucket. ur brother walks home past the creek every day huh.' },
      { who: 'Dani', text: 'who is this.' },
      { who: 'xNoOneKnowsx', text: 'a fan. relax. kids should have a grownup looking out for them.' },
      { who: 'Dani', text: 'stay away from him. stay away from her.' },
    ],
  },
  {
    id: 'last-log',
    with: 'xNoOneKnowsx',
    when: 'Oct 13, 2006 11:51 PM',
    lines: [
      { who: 'xNoOneKnowsx', text: 'u tell anyone, i\'ll know. ray tells me everything.' },
      { who: 'Dani', text: 'then he can tell u this. i already told him. and i am not staying.' },
    ],
  },
];

export interface AlbumPhoto {
  id: string;
  art: string;
  caption: string;
  camera: Shot['camera'];
  stamp?: string;
  quirks?: Shot['quirks'];
}

export const PUBLIC_ALBUM: AlbumPhoto[] = [
  { id: 'sleep', art: 'll/mari-sleepover', caption: 'sleepover. she let me do her liner.', camera: 'digicam', stamp: '09 28 06' },
  { id: 'rink', art: 'll/dani-skateland-front-row', caption: 'front row. the rink.', camera: 'digicam', stamp: '10 13 06', quirks: ['motion-blur'] },
  { id: 'back', art: 'll/mari-backstage', caption: 'warped. wade\'s arm. she wants to be anywhere else.', camera: 'digicam', stamp: '07 22 06', quirks: ['missed-focus'] },
];

export const DONT_ALBUM: AlbumPhoto[] = [
  { id: 'prints', art: 'll/dani-desk-crt', caption: 'Print Screen. The messages, saved. She brought these to the station on Oct 3.', camera: 'webcam' },
  { id: 'deal', art: 'll/wade-door', caption: 'Sent folder, Oct 13. The deal she sent Wade: leave Mari alone, leave Owen alone, and she will not post the printouts. She does not trust it. She sends it anyway.', camera: 'digicam', stamp: '10 13 06' },
];

export interface DiaryPost {
  id: string;
  when: string;
  mood: string;
  friendsOnly: boolean;
  body: string;
}

export const DIARY: DiaryPost[] = [
  { id: 'd1', when: 'Aug 24, 2006', mood: 'protective', friendsOnly: false, body: 'pluto got demoted and rex cried for an hour. i wrote the essay like it was for school. it is for him. a thing does not stop being itself because a committee got tired.' },
  { id: 'd2', when: 'Sept 2, 2006', mood: 'lyric', friendsOnly: false, body: 'summer was a liar with a sunburned smile. tasha let me write it on the flyer. i am not in the band. i am the person who draws the stars so the band has somewhere to stand.' },
  { id: 'd3', when: 'Sept 28, 2006', mood: 'awake', friendsOnly: true, body: 'i saw mari\'s screen. i was not supposed to. i saved the messages anyway. a grown man does not get to call a fifteen year old mature and then tell her to hide it.' },
  { id: 'd4', when: 'Sept 30, 2006', mood: 'done', friendsOnly: true, body: 'wade is off the top 8. mari asked why. i did not tell her the whole thing yet. i told him to leave her alone. he laughed like i was a kid at his merch table.' },
  { id: 'd5', when: 'Oct 3, 2006', mood: 'small', friendsOnly: true, body: 'i brought the printouts to officer sutter. he called it scene drama. he called wade while i was still in the chair. dad says i embarrass the house. the wall has a new dent. that was not the scene.' },
  { id: 'd6', when: 'Oct 11, 2006', mood: 'soft', friendsOnly: true, body: 'to my anonymous commenter. i know its u rex. ur spelling gives u away (its SNEAK buddy). im not mad. tomorrow im gonna tell u something and u have to be the bravest dinosaur ever.' },
];

export const ANON_COMMENTS = [
  { id: 'a1', when: 'Oct 9, 2006 3:22 PM', ip: '24.9.11.4', text: 'poser. hot topic called. they want their studs back.' },
  { id: 'a2', when: 'Oct 10, 2006 3:41 PM', ip: '68.14.22.9', text: 'u sneek out thursdays. i counted.' },
  { id: 'a3', when: 'Oct 12, 2006 4:05 PM', ip: '68.14.22.9', text: 'gona tell mom if u leave the porch light off. rawr.' },
  { id: 'a4', when: 'Oct 13, 2006 11:52 PM', ip: '68.14.22.9', text: 'i wont tell. promise. rawr.' },
];

export const RAZR_THREAD = [
  { who: 'Jared', when: 'Oct 13, 11:38 PM', text: '2nite 12. end of maple. dont park under the light.' },
  { who: 'Dani', when: 'Oct 13, 11:44 PM', text: 'ok. if i dont come out, go. dont come to the door.' },
];

export const DRAFTS = [
  { to: 'Mom', text: 'mom im ok. im not running from u. please dont let dad hurt J. hes helping me.' },
  { to: 'Mom', text: 'if anything happens 2 me its wade pruitt. the insurance is in dont.' },
];

export const VOICE = [
  "Hi Rex. It's me.",
  "You're probably mad at me, and that's okay, dinosaurs are allowed to be mad.",
  "I have to go away for a while because a bad grown-up wants to hurt people I love, and you're the people I love the most.",
  "This isn't your fault. Nothing is ever going to be your fault.",
  "When you're big, if you want to find me, look for the dinosaur. I'll be the one roaring.",
  "Goodnight, Rex. Don't let the meteors bite.",
];

export const JO_WALL = [
  { who: 'Jo Rex', when: 'Nov 2, 2011', text: 'rawr :)' },
  { who: 'Owen', when: 'Nov 2, 2011', text: 'lol who r u' },
  { who: 'Jo Rex', when: '2013–2026', text: 'likes the teaching job. likes the dinosaur unit. never comments again until the servers start to die.' },
];

export const JO_AFTER = [
  'it means i love you in dinosaur.',
  'hi rex. you found the lunchbox.',
  'can I call you?',
];

export const LEMON_NOTE = 'LemonWire shared folder, warped_tour_2006_live.avi. Cody\'s tape from behind the rink. Wade has Mari by the wrist. Dani pulls her away. The camera is far. The clip cuts before anything worse. The filename on the desktop copy was a lie. This one has Cody\'s note in the description: "if the fake name ever matters, the real file is this one."';

export function headlineFor(to: 'reporter' | 'state', five: boolean): string {
  const n = five ? 'five' : 'four';
  if (to === 'reporter') return `Wren Lake music school founder charged; ${n} women come forward.`;
  return `State investigators charge Wren Lake promoter after brother's evidence; school closed.`;
}

export const RESOURCES = 'If someone is hurting you, you can tell a person who is not in the room with them. In the US, the National Sexual Assault Hotline is 800-656-4673. This story is fiction. The part about telling someone is not.';
