export interface Track {
  id: string;
  title: string;
  artist: string;
  file: string;
  /** Key passed to Joist's player. Silent until a free file is dropped in audio/. */
  audioKey: string;
  lastPlayed?: string;
  note?: string;
}

export const PLAYLIST: Track[] = [
  {
    id: 'porchlight',
    title: 'Your Porchlight, My Lighthouse',
    artist: 'The Lamplight Effect',
    file: 'Porchlight.mp3',
    audioKey: 'clips/porchlight',
    lastPlayed: '3/3/2026 9:14 PM',
    note: 'Mom played this every March 3. The OurSpace copy is gone. This file is still here.',
  },
  {
    id: 'summer',
    title: 'Summer Was a Liar',
    artist: 'Sadie Hawkins Riot',
    file: 'summer_was_a_liar.mp3',
    audioKey: 'clips/summer',
  },
  {
    id: 'condensation',
    title: 'I Wrote Your Name in the Condensation',
    artist: 'Cassette Funeral',
    file: 'condensation.mp3',
    audioKey: 'clips/condensation',
  },
  {
    id: 'xoxo',
    title: 'XOXO, Arsonist',
    artist: 'Cassette Funeral',
    file: 'xoxo_arsonist.mp3',
    audioKey: 'clips/xoxo',
  },
  {
    id: 'fake',
    title: 'eminem_lose_yourself_REAL.mp3',
    artist: 'unknown (LemonWire)',
    file: 'eminem_lose_yourself_REAL.mp3',
    audioKey: 'clips/lemonwire-mislabel',
    note: 'LemonWire lied. It is a basement recording of a band from Columbus. The filename is the joke and the warning.',
  },
];

export interface DeskFile {
  id: string;
  name: string;
  where: 'docs' | 'pictures' | 'recycle';
  kind: 'text' | 'photo' | 'zip' | 'paint';
  body?: string;
  art?: string;
  locked?: boolean;
}

export const FILES: DeskFile[] = [
  {
    id: 'pluto',
    name: 'Why Pluto Should Still Be a Planet.doc',
    where: 'docs',
    kind: 'text',
    body: `Why Pluto Should Still Be a Planet
Danielle Mercer
Honors English, August 25, 2006

My little brother cried for an hour, so this is personal.

On August 24 a room of adults decided Pluto does not count anymore. They have a new word for it. The new word does not help a nine-year-old who learned the planets in order and said the last one like a secret. He stood in the kitchen and he roared, because that is what he does when the world is wrong, and it works on me and it did not work on the news.

A thing does not stop being itself because a committee got tired. Pluto is far and small and it keeps going around anyway. That is most of the people I like.

Ms. Kellner says I am not supposed to say "this is personal" in paragraph one. I am saying it in paragraph one. The rest of the essay can be facts. This part is the reason.

(The rest of the essay is citations and a drawing of a dinosaur in the margin, labeled "peer review.")`,
  },
  {
    id: 'zip',
    name: 'stuff.zip',
    where: 'docs',
    kind: 'zip',
    locked: true,
    body: '4 M. her bday.\n\nThe archive is here. The conversations inside it are not part of this opening. The comment on the zip is the whole clue she left on the filename.',
  },
  {
    id: 'booth',
    name: 'MALL BOOTH 2006.jpg',
    where: 'pictures',
    kind: 'photo',
    art: 'll/dani-owen-photobooth',
    body: 'ME + MY #1 ★ LIL REX',
  },
  {
    id: 'mirror',
    name: 'mirror.jpg',
    where: 'pictures',
    kind: 'photo',
    art: 'll/dani-mirror-belt',
  },
  {
    id: 'cake',
    name: 'rex bday.jpg',
    where: 'pictures',
    kind: 'photo',
    art: 'll/owen-9th-birthday',
  },
  {
    id: 'bo',
    name: 'RIP_BOJANGLES.bmp',
    where: 'pictures',
    kind: 'photo',
    art: 'll/bojangles',
    body: 'A hamster with a halo, drawn in Paint. First pet. The filename is doing a lot of work.',
  },
  {
    id: 'dino',
    name: 'OWENS DINO PICTUR.bmp',
    where: 'recycle',
    kind: 'paint',
    body: 'Saved in a hurry. The spelling is his.',
  },
  {
    id: 'drawer',
    name: 'RAZR - DONT TOUCH OWEN.txt',
    where: 'docs',
    kind: 'text',
    body: 'Taped to the charger in the desk drawer.\n\nRAZR – DONT TOUCH OWEN\n\nThe phone is not in the drawer. The sticker she put on it says ♥REXY♥. On a T9 pad that is 7399. The phone itself is in the lunchbox, in his old closet.',
  },
  {
    id: 'night',
    name: 'nightnight.txt',
    where: 'recycle',
    kind: 'text',
    body: 'every night: goodnight rex, dont let the meteors bite.\n\n(Deleted, still in the bin. She emptied nothing.)',
  },
];

export interface Buddy {
  id: string;
  screen: string;
  name: string;
  away: string;
  online: boolean;
}

export const BUDDIES: Buddy[] = [
  { id: 'mari', screen: 'marisolxsparkles', name: 'Mari', away: 'leave me on. im not sleeping im just thinking', online: true },
  { id: 'jared', screen: 'drumsnotdrugs', name: 'Jared', away: 'drums. come to the show or dont. ill be the one counting', online: false },
  { id: 'cody', screen: 'cdyphm', name: 'Cody', away: 'filming. dont wave at the camera', online: true },
  { id: 'brynn', screen: 'brynnxdeadxroses', name: 'Brynn', away: 'if u have to ask u cant sit with us', online: false },
  { id: 'kelsey', screen: 'kelsbelsx', name: 'Kelsey', away: 'frosty barn. if u want a cone get here before close', online: false },
  { id: 'tasha', screen: 'tashariot', name: 'Tasha', away: '♪ summer was a liar with a sunburned smile ♪', online: false },
];

export const DANI_AWAYS = [
  '♪ summer was a liar ♪',
  '@ skateland. txt me',
  'brb rex needs me 2 be the triceratops again',
  'homework. (lying)',
];

export interface LogLine {
  who: string;
  text: string;
}

export interface ChatLog {
  id: string;
  with: string;
  when: string;
  lines: LogLine[];
}

export const LOGS: ChatLog[] = [
  {
    id: 'mari-show',
    with: 'marisolxsparkles',
    when: 'Oct 12, 2006 11:41 PM',
    lines: [
      { who: 'Mari', text: 'u coming 2 skateland fri?? cassette funeral is playing and i will DIE' },
      { who: 'Dani', text: 'yes if i can get off work. tell cody to save us the floor. the rail is a trap.' },
      { who: 'Mari', text: 'bryann said rail or ur not really there' },
      { who: 'Dani', text: 'brynn can sit wherever she wants. u sit where i can see u.' },
      { who: 'Mari', text: 'ok mom' },
      { who: 'Dani', text: 'rawr' },
    ],
  },
  {
    id: 'cody-flyer',
    with: 'cdyphm',
    when: 'Oct 11, 2006 4:02 PM',
    lines: [
      { who: 'Cody', text: 'the xerox ate the left star. i filmed the wall anyway' },
      { who: 'Dani', text: 'of course it did. the machine hates me and it is mutual' },
      { who: 'Cody', text: 'u want the tape of soundcheck or is that just for me and my empty social life' },
      { who: 'Dani', text: 'keep it. if friday gets weird i want proof it was a show and not a rumor' },
    ],
  },
  {
    id: 'kelsey-shift',
    with: 'kelsbelsx',
    when: 'Oct 13, 2006 3:18 PM',
    lines: [
      { who: 'Kelsey', text: 'u still closing' },
      { who: 'Dani', text: 'can u take it. i will owe u forever. tips in the tin are yours if i dont come back for them tonight' },
      { who: 'Kelsey', text: 'thats a weird way to say u have a show' },
      { who: 'Dani', text: 'its a show. its also a weird way. thank u.' },
    ],
  },
  {
    id: 'jared-ride',
    with: 'drumsnotdrugs',
    when: 'Oct 10, 2006 12:22 AM',
    lines: [
      { who: 'Jared', text: 'u dont have to explain the town to me. i have ears. the town uses them.' },
      { who: 'Dani', text: 'i am 16 and everybody has a theory and none of the theories are "she is tired"' },
      { who: 'Jared', text: 'ur 16. im not doing anything stupid. but ill drive u anywhere, anytime, no questions.' },
      { who: 'Dani', text: 'that is the first adult sentence anybody has said to me this month and ur barely an adult' },
      { who: 'Jared', text: 'dont tell the message board' },
    ],
  },
];

export interface Mail {
  id: string;
  atMinute: number;
  from: string;
  subject: string;
  body: string;
}

export const MAIL: Mail[] = [
  {
    id: 'spam',
    atMinute: 0,
    from: 'Prize Patrol <noreply@totallyprizes.example>',
    subject: 'You won a free iPod nano!!!',
    body: 'Click here to claim. She did not click here. The nano in the desk drawer is the real one, labeled in Sharpie, and the sticky note says it stays.',
  },
  {
    id: 'warped',
    atMinute: 0,
    from: 'tickets@summerfest.example',
    subject: 'Order confirmation — two lawn tickets',
    body: 'Summer 2006. Two lawn tickets, Columbus. Paid from the Altoids tin labeled MOVIE MONEY. A note in her sent folder, never finished: "one for me, one for mari. she is not going backstage without me again."',
  },
  {
    id: 'shutdown',
    atMinute: 22,
    from: 'OurSpace Trust & Safety <noreply@ourspace.com>',
    subject: 'We are turning the lights off',
    body: `Danielle,

OurSpace is deleting accounts that have been inactive since before 2016. The servers come down in 7 days.

Logging in will not save an account that has already been flagged. Songs uploaded before the 2019 move are already gone. Profiles that stay quiet will show "this profile is no longer available" as the lights go out.

If this mailbox still belongs to a person, this is the notice.

— OurSpace
(Sent to every address that ever signed up. Owen got the same news on his phone in the driveway.)`,
  },
];

export interface HistoryRow {
  when: string;
  url: string;
  title: string;
}

export function browserHistory(): HistoryRow[] {
  const rows: HistoryRow[] = [
    { when: '10/13/2006 11:02 PM', url: 'http://www.ourspace.com/danirawrrr', title: 'x.dani.x' },
    { when: '10/13/2006 8:14 PM', url: 'http://www.ourspace.com/thelamplighteffect', title: 'THE LAMPLIGHT EFFECT' },
    { when: '10/13/2006 6:02 PM', url: 'http://www.searchly.com/search?q=greyhound+columbus', title: 'Searchly: greyhound columbus' },
    { when: '10/12/2006 9:40 PM', url: 'http://www.ourspace.com/marisolxsparkles', title: 'mArIsOl' },
  ];
  for (let y = 2026; y >= 2007; y--) {
    rows.unshift({ when: `3/3/${y} 9:14 PM`, url: 'http://www.ourspace.com/danirawrrr', title: 'x.dani.x' });
  }
  return rows;
}

export const PAST_SEARCHES = [
  'lamplight effect porchlight lyrics',
  'greyhound columbus',
  'how to hide a file in windows',
  'pluto still a planet argument',
  'pc4pc means',
];

export interface PhoneMsg {
  id: string;
  from: 'them' | 'owen';
  text: string;
}

export interface ThreadDef {
  id: string;
  title: string;
  preview: string;
  unread: number;
  /** No new messages. Owen scrolls anyway. */
  quiet?: boolean;
  messages: PhoneMsg[];
}

export const THREADS: ThreadDef[] = [
  {
    id: 'marcus',
    title: 'Marcus',
    preview: 'u alive',
    unread: 2,
    messages: [
      { id: 'm0', from: 'them', text: 'the group chat is unhinged about the projector again. i am not fixing it. i teach language arts. the projector is a science problem. that is you.' },
      { id: 'm1', from: 'them', text: 'u alive' },
    ],
  },
  {
    id: 'science',
    title: '7TH GRADE SCIENCE',
    preview: 'donuts in the lounge',
    unread: 14,
    messages: [
      { id: 's1', from: 'them', text: 'Priya: sub plans are in the folder if anybody is out tomorrow' },
      { id: 's2', from: 'them', text: 'Greg: projector in 214 is dead again. it smells like a marshmallow.' },
      { id: 's3', from: 'them', text: 'Priya: do NOT put in a ticket that says marshmallow' },
      { id: 's4', from: 'them', text: 'Greg: too late' },
      { id: 's5', from: 'them', text: 'Nina: I brought donuts. they are in the lounge. they will be gone by 8.' },
      { id: 's6', from: 'them', text: 'Greg: owen you ok? you missed the meeting' },
      { id: 's7', from: 'them', text: 'Priya: he is at his mom\'s house. leave him.' },
      { id: 's8', from: 'them', text: 'Greg: I am leaving him. I am also saying the projector is his emotionally.' },
      { id: 's9', from: 'them', text: 'Nina: the map test is copied. owen\'s stack is on his chair.' },
      { id: 's10', from: 'them', text: 'Priya: dinosaur unit starts monday. his room is already covered in paper reptiles. it is a lot. it is also beautiful.' },
      { id: 's11', from: 'them', text: 'Greg: donuts status: gone' },
      { id: 's12', from: 'them', text: 'Nina: greg.' },
      { id: 's13', from: 'them', text: 'Greg: I saved him a plain one. it is in a napkin with his name. the napkin lost.' },
      { id: 's14', from: 'them', text: 'Priya: owen, whenever you see this, the meeting was fine and you did not miss anything except greg.' },
    ],
  },
  {
    id: 'mom',
    title: 'Mom',
    preview: 'DID YOU EAT',
    unread: 0,
    quiet: true,
    messages: [
      { id: 'mo1', from: 'them', text: 'CALL ME WHEN YOU GET HOME' },
      { id: 'mo2', from: 'owen', text: 'home. ate. the dinosaur test went fine. they all spelled stegosaurus wrong in the same way, which feels like a movement.' },
      { id: 'mo3', from: 'them', text: 'LOVE YOU' },
      { id: 'mo4', from: 'them', text: 'DID YOU EAT' },
      { id: 'mo5', from: 'them', text: 'THE PORCH LIGHT IS ON A TIMER NOW SO DONT WORRY IF IM AT WORK' },
      { id: 'mo6', from: 'owen', text: 'I know. I saw it from the street last time.' },
      { id: 'mo7', from: 'them', text: 'GOOD. SHE LIKED IT ON.' },
    ],
  },
  {
    id: 'dad',
    title: 'Dad',
    preview: 'call me when you can',
    unread: 1,
    messages: [
      { id: 'd1', from: 'them', text: 'call me when you can' },
      { id: 'd2', from: 'them', text: 'I know you\'re at the house. Rhonda told me. I\'m not coming up unless you ask. Tucson is the same. I\'m still sober. That\'s the whole report.' },
    ],
  },
  {
    id: 'rhonda',
    title: 'Aunt Rhonda',
    preview: 'You don\'t have to do it alone.',
    unread: 1,
    messages: [
      { id: 'r1', from: 'them', text: 'Did you get to her room yet? You don\'t have to do it alone.' },
    ],
  },
  {
    id: 'vivian',
    title: 'Vivian',
    preview: 'drinks thursday?',
    unread: 1,
    messages: [
      { id: 'v1', from: 'them', text: 'drinks thursday? the place with the string lights. you can say no. you can also say you\'re at your mom\'s and I\'ll pretend I understand houses.' },
    ],
  },
  {
    id: 'deb',
    title: 'Deb',
    preview: 'the silver car',
    unread: 1,
    messages: [
      { id: 'deb1', from: 'them', text: 'Owen, it is Deb from next door. I told an officer in 2006 about a silver car at the end of Maple, a little after midnight. He said it was nothing. I still have the night written down.' },
    ],
  },
  {
    id: 'ray',
    title: 'Ray Sutter',
    preview: 'Danielle\'s computer',
    unread: 1,
    messages: [
      { id: 'ray1', from: 'them', text: 'Owen, Ray Sutter. I am sorry about your mother. If you find anything official in Danielle\'s room, the department should have it. I can come by.' },
      { id: 'ray2', from: 'them', text: 'I\'m outside. Let\'s talk about Danielle\'s computer.' },
    ],
  },
  {
    id: 'dentist',
    title: 'Dentist',
    preview: 'Cleaning Tue 12/15',
    unread: 1,
    messages: [{ id: 'de1', from: 'them', text: 'Reminder: cleaning Tue 12/15, 8:10 AM. Reply STOP to stop, which never works.' }],
  },
];

export interface ClockText {
  id: string;
  atMinute: number;
  thread: string;
  text: string;
}

export const CLOCK_TEXTS: ClockText[] = [
  { id: 'marcus-20', atMinute: 20, thread: 'marcus', text: 'u fall into the computer yet or is the house just sad. both are allowed.' },
  { id: 'sci-45', atMinute: 45, thread: 'science', text: 'Greg: owen you ok? you missed the meeting. projector still dead. donuts gone. priya says stop texting the group.' },
  { id: 'viv-70', atMinute: 70, thread: 'vivian', text: 'you alive?' },
  { id: 'rhonda-80', atMinute: 80, thread: 'rhonda', text: 'The porch light is on. I can see it from Deb\'s. Come over if the room gets loud.' },
];

export interface Hint {
  kind: string;
  label: string;
  owen: string;
  marcus: string;
  owenAgain?: string;
}

export const HINTS: Hint[] = [
  {
    kind: 'pc4pc',
    label: "what's a PC4PC",
    owen: "what's a PC4PC",
    marcus: 'picture for picture comment. you trade comments. did you never have a myspace??',
    owenAgain: 'I was NINE.',
  },
  {
    kind: 'os',
    label: "i can't get into the computer",
    owen: "i can't get into the computer. the hint says my #1. lowercase, no spaces.",
    marcus: 'you said she had a nickname for you. the one on the corkboard. i\'m not typing it. you should. it\'s yours.',
  },
  {
    kind: 'space',
    label: 'the ourspace password',
    owen: 'ourspace wants a password. a sticky on the monitor says fave song plus his birthday.',
    marcus: 'then you need the song and the birthday. her page might say the song out loud. the birthday is in your wallet. whose birthday do you think "his" is.',
  },
  {
    kind: 'top8',
    label: 'she ranked her friends',
    owen: 'top 8. she ranked people in public. i\'m number one. there\'s a dinosaur page.',
    marcus: 'tap number one. obviously. also that is extremely 2006 and i respect her for the bit.',
  },
];

export interface Note {
  id: string;
  discovery: string;
  text: string;
}

export const NOTES: Note[] = [
  { id: 'rex', discovery: 'saw-strip', text: "She called me Rex. I'd forgotten that." },
  { id: 'plan', discovery: 'saw-sticky', text: 'Charger. Cash from the tin. Leave the nano for R. Delete the history, with two question marks. She planned it.' },
  { id: 'played', discovery: 'saw-last-played', text: 'Porchlight.mp3. Last played March 3, 2026. Somebody has been turning this computer on.' },
  { id: 'visits', discovery: 'saw-history', text: 'ourspace.com/danirawrrr, once a year, every March 3, 2007 through 2026. Mom never knew the passwords. She knew the song.' },
  { id: 'pc4pc', discovery: 'saw-layout', text: "What is a PC4PC. Is that a computer thing. Everyone on here says thx for the add. Was 2006 just one giant thank-you card?" },
  { id: 'song', discovery: 'saw-song-dead', text: "Her page tried to play music at me. I didn't press anything. The internet used to just yell songs at you. The player says the song is no longer available." },
  { id: 'top8', discovery: 'saw-top8', text: "Top 8. You had to rank your friends. Publicly. In order. Who signed off on that. (I'm #1.)" },
  { id: 'dino', discovery: 'saw-lil-rex', text: 'Age: 99. About me: i am a T-REX. my sister is the best. RAWR. She built this when I was nine.' },
  { id: 'hook', discovery: 'saw-last-login', text: 'November 2 is my birthday. Someone logged in as my sister on my fourteenth birthday, five years after she disappeared.' },
];
