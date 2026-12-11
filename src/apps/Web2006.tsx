import { useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { ANON_COMMENTS, DEEP_MAIL, DIARY, DONT_ALBUM, JO_AFTER, JO_WALL, LEMON_NOTE, PUBLIC_ALBUM, headlineFor } from '@game/content/later';
import { checkAlbum, checkDiary, checkPic, checkYear } from '@game/content/puzzles';
import { useRun } from '@game/state';
import { PhotoLook } from '../photo/PhotoLook';
import { Field } from '../input/keys';
import { ui, uiBold } from '../ui/type';

function Lock({ title, body, placeholder, onTry }: { title: string; body: string; placeholder: string; onTry: (v: string) => string }) {
  const [pw, setPw] = useState('');
  const [nudge, setNudge] = useState('');
  return (
    <View style={styles.page}>
      <Text style={styles.h1}>{title}</Text>
      <Text style={styles.body}>{body}</Text>
      <Field value={pw} onChange={setPw} onSubmit={() => setNudge(onTry(pw))} placeholder={placeholder} secure />
      <Pressable onPress={() => setNudge(onTry(pw))} style={styles.btn}><Text style={styles.btnText}>Log in</Text></Pressable>
      {nudge ? <Text style={styles.nudge}>{nudge}</Text> : null}
    </View>
  );
}

export function PicBucket({ onNav }: { onNav: (url: string) => void }) {
  const unlocked = useRun((s) => s.unlocked);
  const picIn = useRun((s) => s.picIn);
  const albumIn = useRun((s) => s.albumIn);
  const unlockPic = useRun((s) => s.unlockPic);
  const unlockAlbum = useRun((s) => s.unlockAlbum);
  const spend = useRun((s) => s.spend);
  const [albumPw, setAlbumPw] = useState('');
  const [nudge, setNudge] = useState('');
  if (!unlocked) return <View style={styles.page}><Text style={styles.h1}>PicBucket</Text><Text style={styles.body}>The account is still in the part of the night behind the unlock. The free portion ends on Last Login.</Text></View>;
  if (!picIn) {
    return (
      <Lock
        title="PicBucket"
        body="danirawrrr. The password was emailed in plain text. It is still in Coldmail."
        placeholder="password"
        onTry={(v) => {
          const r = checkPic(v);
          if (r.ok) unlockPic();
          else spend('wrongPassword');
          return r.nudge;
        }}
      />
    );
  }
  return (
    <View style={styles.page}>
      <Text style={styles.h1}>PicBucket · danirawrrr</Text>
      <Text style={styles.h2}>public</Text>
      <View style={styles.row}>
        {PUBLIC_ALBUM.map((p) => (
          <PhotoLook key={p.id} shot={{ id: p.id, art: p.art, caption: p.caption, camera: p.camera, stamp: p.stamp, quirks: p.quirks }} width={160} />
        ))}
      </View>
      <Text style={styles.h2}>dont · private</Text>
      {albumIn ? (
        <View style={{ gap: 8 }}>
          <View style={styles.row}>
            {DONT_ALBUM.map((p) => (
              <PhotoLook key={p.id} shot={{ id: p.id, art: p.art, caption: p.caption, camera: p.camera, stamp: p.stamp }} width={180} />
            ))}
          </View>
          <Text style={styles.body}>{LEMON_NOTE}</Text>
          <Pressable onPress={() => onNav('http://www.lemonwire.com/share/warped')}><Text style={styles.link}>Open the LemonWire file</Text></Pressable>
        </View>
      ) : (
        <View style={{ gap: 6 }}>
          <Text style={styles.body}>Password protected. The unsent draft names the word.</Text>
          <Field value={albumPw} onChange={setAlbumPw} onSubmit={() => {
            const r = checkAlbum(albumPw);
            if (r.ok) unlockAlbum();
            else { spend('wrongPassword'); setNudge(r.nudge); }
          }} placeholder="album password" secure />
          {nudge ? <Text style={styles.nudge}>{nudge}</Text> : null}
        </View>
      )}
    </View>
  );
}

export function LiveDiary() {
  const unlocked = useRun((s) => s.unlocked);
  const diaryIn = useRun((s) => s.diaryIn);
  const unlockDiary = useRun((s) => s.unlockDiary);
  const spend = useRun((s) => s.spend);
  const discover = useRun((s) => s.discover);
  if (!unlocked) return <View style={styles.page}><Text style={styles.h1}>LiveDiary</Text><Text style={styles.body}>paper_lanterns is remembered on this computer. The diary itself is past the free portion.</Text></View>;
  if (!diaryIn) {
    return (
      <Lock
        title="LiveDiary"
        body="Username paper_lanterns, already filled in. The password is the goodnight in the Recycle Bin, and on lil rex under Heroes."
        placeholder="password"
        onTry={(v) => {
          const r = checkDiary(v);
          if (r.ok) {
            unlockDiary();
            discover('saw-diary');
          } else spend('wrongPassword');
          return r.nudge;
        }}
      />
    );
  }
  return (
    <View style={styles.page}>
      <Text style={styles.h1}>paper_lanterns</Text>
      <Text style={styles.kicker}>current music: Summer Was a Liar — Sadie Hawkins Riot</Text>
      {DIARY.filter((p) => !p.friendsOnly).map((p) => (
        <View key={p.id} style={styles.card}><Text style={styles.when}>{p.when} · {p.mood}</Text><Text style={styles.body}>{p.body}</Text></View>
      ))}
      <Text style={styles.h2}>friends only</Text>
      {DIARY.filter((p) => p.friendsOnly).map((p) => (
        <View key={p.id} style={styles.card}><Text style={styles.when}>{p.when} · {p.mood} · friends only</Text><Text style={styles.body}>{p.body}</Text></View>
      ))}
      <Text style={styles.h2}>anonymous comments</Text>
      <Text style={styles.body}>The house IP from the Coldmail DSL welcome is 68.14.22.9. Mom was at work. Dad was at Duffy's. The only people home were Dani and Owen.</Text>
      {ANON_COMMENTS.map((c) => (
        <Text key={c.id} style={styles.body}>{c.when} · {c.ip} · {c.text}</Text>
      ))}
      <Text style={styles.kicker}>Owen, later: It was me. The anonymous one. I was nine.</Text>
    </View>
  );
}

export function YearBook() {
  const unlocked = useRun((s) => s.unlocked);
  const yearIn = useRun((s) => s.yearIn);
  const joSent = useRun((s) => s.joSent);
  const evidence = useRun((s) => s.evidence);
  const unlockYear = useRun((s) => s.unlockYear);
  const sendRawr = useRun((s) => s.sendRawr);
  const spend = useRun((s) => s.spend);
  if (!unlocked) return <View style={styles.page}><Text style={styles.h1}>TheYearbook</Text><Text style={styles.body}>College-only until Sept 26, 2006. His old account is past the free portion.</Text></View>;
  if (!yearIn) {
    return (
      <Lock
        title="TheYearbook"
        body="Owen Mercer, joined in 2010, lying about his age. Security question: favorite dinosaur? The answer is on the kid page. Claws like wolverine."
        placeholder="favorite dinosaur"
        onTry={(v) => {
          const r = checkYear(v);
          if (r.ok) unlockYear();
          else spend('wrongPassword');
          return r.nudge;
        }}
      />
    );
  }
  return (
    <View style={styles.page}>
      <Text style={styles.h1}>Owen Mercer</Text>
      <Text style={styles.body}>2010 wall. like this if ur bored. 14 likes. Her internet at sixteen was hiding her best friend from a grown man. His, at thirteen, was this.</Text>
      {JO_WALL.map((w) => (
        <View key={w.when + w.who} style={styles.card}><Text style={styles.when}>{w.who} · {w.when}</Text><Text style={styles.body}>{w.text}</Text></View>
      ))}
      <Text style={styles.h2}>message Jo Rex</Text>
      {evidence === 'none' ? <Text style={styles.body}>He can type it. He should send the evidence first. The package is in Coldmail, compose.</Text> : null}
      {joSent ? <Text style={styles.kicker}>sent: rawr</Text> : (
        <Pressable onPress={sendRawr} style={styles.btn}><Text style={styles.btnText}>Send "rawr"</Text></Pressable>
      )}
    </View>
  );
}

export function LemonWire() {
  const albumIn = useRun((s) => s.albumIn);
  if (!albumIn) return <View style={styles.page}><Text style={styles.h1}>LemonWire</Text><Text style={styles.body}>A shared folder. The useful file is named in the private album, which is still locked.</Text></View>;
  return (
    <View style={styles.page}>
      <Text style={styles.h1}>warped_tour_2006_live.avi</Text>
      <PhotoLook shot={{ id: 'tape', art: 'll/cody-camcorder', caption: 'from behind the rink', camera: 'digicam', stamp: '07 22 06', quirks: ['motion-blur'] }} width={220} />
      <Text style={styles.body}>{LEMON_NOTE}</Text>
    </View>
  );
}

export function Evidence() {
  const unlocked = useRun((s) => s.unlocked);
  const albumIn = useRun((s) => s.albumIn);
  const evidence = useRun((s) => s.evidence);
  const readThreads = useRun((s) => s.readThreads);
  const sendEvidence = useRun((s) => s.sendEvidence);
  const brynnDone = useRun((s) => s.brynnDone);
  const [to, setTo] = useState<'pd' | 'reporter' | 'state' | null>(null);
  const [picked, setPicked] = useState<string[]>(['logs', 'printouts', 'video', 'drafts']);
  if (!unlocked || !albumIn) {
    return <View style={styles.page}><Text style={styles.h1}>New message</Text><Text style={styles.body}>He does not have the attachments yet. The album named dont is the insurance.</Text></View>;
  }
  const closer = readThreads.includes('ray') ? 'Ray: Whatever you found, bring it to the station.' : 'Wade: Heard you\'re going through old stuff. Funny how things get lost.';
  const toggle = (id: string) => setPicked((p) => (p.includes(id) ? p.filter((x) => x !== id) : [...p, id]));
  return (
    <View style={styles.page}>
      <Text style={styles.h1}>Coldmail · compose</Text>
      <Text style={styles.body}>One email. He chooses what goes in, and who gets it. While the cursor sits on Send, the phone lights up.</Text>
      <Text style={styles.kicker}>{closer}</Text>
      {['logs', 'printouts', 'video', 'drafts'].map((id) => (
        <Pressable key={id} onPress={() => toggle(id)}><Text style={styles.body}>{picked.includes(id) ? '☑' : '☐'} {id}</Text></Pressable>
      ))}
      <Text style={styles.h2}>To</Text>
      {([
        ['pd', 'Wren Lake PD'],
        ['reporter', 'Columbus reporter'],
        ['state', 'State investigators'],
      ] as const).map(([id, label]) => (
        <Pressable key={id} onPress={() => setTo(id)}><Text style={[styles.body, to === id && { fontFamily: uiBold }]}>{to === id ? '→ ' : ''}{label}</Text></Pressable>
      ))}
      <Pressable
        style={styles.btn}
        onPress={() => {
          if (!to || !picked.length) return;
          sendEvidence(to);
          setTo(null);
        }}
      >
        <Text style={styles.btnText}>Send</Text>
      </Pressable>
      {evidence !== 'none' ? <Text style={styles.kicker}>Sent. Later headline: {headlineFor(evidence, brynnDone)}</Text> : <Text style={styles.body}>Wren Lake PD routes to Ray. That ending rewinds to this screen. The other two hold.</Text>}
    </View>
  );
}

export function EpiloguePage() {
  const evidence = useRun((s) => s.evidence);
  const brynnDone = useRun((s) => s.brynnDone);
  const savedPages = useRun((s) => s.savedPages);
  const to = evidence === 'none' ? 'reporter' : evidence;
  return (
    <View style={styles.page}>
      <Text style={styles.h1}>March 3, 2027</Text>
      <Text style={styles.kicker}>{headlineFor(to, brynnDone)}</Text>
      <Text style={styles.body}>Ray pleaded guilty to obstructing the 2006 investigation and testified against his cousin. Dad flew to Pittsburgh and sat in Jared's truck. Neither of them will say what was said.</Text>
      <PhotoLook shot={{ id: 'final', art: 'll/jo-porch', caption: 'me + my #1. dad is half in the doorway.', camera: 'digicam', stamp: '03 03 2027' }} width={220} />
      <Text style={styles.body}>A car with Minnesota plates. A three-legged dog first. Dani is 37, gray in her bangs, stars on her forearm, a gas-station dinosaur lunchbox. Owen says rawr. She laughs until she has to sit on the steps. Dad is half in the doorway. Nobody is looking at him. He is there.</Text>
      <Text style={styles.body}>On the keyboard she types: goodnight rex. dont let the meteors bite.</Text>
      <Text style={styles.body}>He types under it: they already did. we're still here.</Text>
      <Text style={styles.h2}>pages he saved</Text>
      <Text style={styles.body}>{savedPages.length ? savedPages.join(', ') : 'He kept the night in his head. The archive is empty, and the credits still run.'}</Text>
      <Text style={styles.kicker}>Credits over Porchlight. Then the porch light.</Text>
      <Text style={styles.body}>If someone is hurting you, you can tell a person who is not in the room with them. In the US, the National Sexual Assault Hotline is 800-656-4673. This story is fiction. The part about telling someone is not.</Text>
      {JO_AFTER.length ? null : null}
    </View>
  );
}

export function BrynnThread({ onDone }: { onDone: () => void }) {
  const brynnDone = useRun((s) => s.brynnDone);
  const finishBrynn = useRun((s) => s.finishBrynn);
  return (
    <View style={styles.card}>
      <Text style={styles.h2}>2026 · Brynn</Text>
      <Text style={styles.body}>I saw the news about the servers. I was awful to your sister. I need you to know why, or I need you to know it wasn't all her. Can I show you something I wrote in 2004 and deleted?</Text>
      <Text style={styles.body}>The un-hidden LiveDiary post, age 14, never names Wade. The details match the printouts. She was fourteen. He had already found her.</Text>
      {brynnDone ? <Text style={styles.kicker}>He read it. The epilogue will say five women.</Text> : (
        <Pressable onPress={() => { finishBrynn(); onDone(); }} style={styles.btn}><Text style={styles.btnText}>Read the 2004 post</Text></Pressable>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  page: { padding: 12, gap: 8, backgroundColor: '#fff' },
  h1: { fontFamily: uiBold, fontSize: 22, color: '#003399' },
  h2: { fontFamily: uiBold, fontSize: 16, color: '#003399', marginTop: 6 },
  kicker: { fontFamily: uiBold, fontSize: 13, color: '#7a4b00' },
  body: { fontFamily: ui, fontSize: 13, color: '#222', lineHeight: 18 },
  when: { fontFamily: uiBold, fontSize: 11, color: '#666' },
  card: { borderWidth: 1, borderColor: '#99b', padding: 6, gap: 4 },
  row: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  btn: { backgroundColor: '#003399', paddingHorizontal: 8, paddingVertical: 4, alignSelf: 'flex-start' },
  btnText: { color: '#fff', fontFamily: uiBold, fontSize: 12 },
  nudge: { fontFamily: ui, fontSize: 12, color: '#5c4300' },
  link: { color: '#0645ad', fontFamily: ui, fontSize: 13, textDecorationLine: 'underline' },
});
