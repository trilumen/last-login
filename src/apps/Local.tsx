import { useEffect, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { play, effect } from '@joist/audio/sound';
import { BUDDIES, DANI_AWAYS, FILES, HINTS, LOGS, MAIL, PLAYLIST, THREADS } from '@game/content/world';
import { checkPet, checkZip } from '@game/content/puzzles';
import { useRun } from '@game/state';
import { PhotoLook } from '../photo/PhotoLook';
import { Field } from '../input/keys';
import { comic, mono, ui, uiBold, xp } from '../ui/type';

export function Wavamp() {
  const songId = useRun((s) => s.songId);
  const songOn = useRun((s) => s.songOn);
  const playSong = useRun((s) => s.playSong);
  const stopSong = useRun((s) => s.stopSong);
  const discover = useRun((s) => s.discover);
  const spend = useRun((s) => s.spend);
  const [missing, setMissing] = useState<string | null>(null);
  useEffect(() => {
    discover('saw-last-played');
  }, [discover]);
  const current = PLAYLIST.find((t) => t.id === songId) ?? PLAYLIST[0];
  const start = (id: string) => {
    const track = PLAYLIST.find((t) => t.id === id);
    playSong(id);
    spend('readFile');
    if (track && !play(track.audioKey)) setMissing(track.audioKey);
    else setMissing(null);
  };
  return (
    <View style={styles.amp}>
      <Text style={styles.ampTitle}>WAVAMP</Text>
      <Text style={styles.ampNow}>{songOn ? `▶ ${current.title}` : 'stopped'}</Text>
      <Text style={styles.ampArtist}>{current.artist}</Text>
      {current.lastPlayed ? <Text style={styles.alert}>Last played {current.lastPlayed}</Text> : null}
      {current.note ? <Text style={styles.ampNote}>{current.note}</Text> : null}
      {missing ? <Text style={styles.ampNote}>No audio file for {missing} yet. The key is wired. Drop a free recording in audio/clips and run npm run audio.</Text> : null}
      <View style={styles.row}>
        <Pressable onPress={() => (songOn ? stopSong() : start(current.id))} style={styles.btn}><Text style={styles.btnText}>{songOn ? 'Stop' : 'Play'}</Text></Pressable>
      </View>
      {PLAYLIST.map((t) => (
        <Pressable key={t.id} onPress={() => start(t.id)} style={[styles.track, t.id === current.id && styles.trackOn]}>
          <Text style={styles.trackTitle}>{t.file}</Text>
          <Text style={styles.small}>{t.artist} — {t.title}{t.lastPlayed ? ` · last played ${t.lastPlayed}` : ''}</Text>
        </Pressable>
      ))}
    </View>
  );
}

export function FilesApp() {
  const root = useRun((s) => s.filesRoot);
  const openId = useRun((s) => s.openFileId);
  const setFiles = useRun((s) => s.setFiles);
  const spend = useRun((s) => s.spend);
  const zipIn = useRun((s) => s.zipIn);
  const unlockZip = useRun((s) => s.unlockZip);
  const [pw, setPw] = useState('');
  const [nudge, setNudge] = useState('');
  const list = FILES.filter((f) => f.where === root);
  const file = FILES.find((f) => f.id === openId);
  return (
    <View style={{ flex: 1, flexDirection: 'row', backgroundColor: '#fff' }}>
      <View style={styles.side}>
        {(['docs', 'pictures', 'recycle'] as const).map((r) => (
          <Pressable key={r} onPress={() => setFiles(r, null)} style={styles.sideItem}>
            <Text style={{ fontFamily: uiBold }}>{r === 'docs' ? 'My Documents' : r === 'pictures' ? 'My Pictures' : 'Recycle Bin'}</Text>
          </Pressable>
        ))}
      </View>
      <ScrollView style={{ flex: 1 }} contentContainerStyle={{ padding: 8, gap: 6 }}>
        {!file ? list.map((f) => (
          <Pressable key={f.id} onPress={() => { spend('readFile'); setFiles(root, f.id); }} style={styles.fileRow}>
            <Text style={{ fontFamily: ui }}>{f.name}</Text>
          </Pressable>
        )) : null}
        {file?.kind === 'text' ? <Text style={styles.doc}>{file.body}</Text> : null}
        {file?.kind === 'photo' && file.art ? (
          <View>
            <PhotoLook shot={{ id: file.id, art: file.art, camera: file.id === 'booth' ? 'photobooth' : file.id === 'bo' ? 'disposable-scan' : 'digicam', caption: file.body, quirks: file.id === 'booth' ? ['no-stamp'] : undefined, stamp: '08 02 06' }} width={280} />
          </View>
        ) : null}
        {file?.kind === 'paint' ? <PaintDino name={file.name} /> : null}
        {file?.kind === 'zip' ? (
          <View style={{ gap: 8 }}>
            <Text style={styles.doc}>{file.body}</Text>
            {zipIn ? (
              <Text style={styles.doc}>The password was her birthday, the way the comment promised. The late-October logs are still packed for the rest of the run. What is here already is in BIM.</Text>
            ) : (
              <>
                <Field value={pw} onChange={setPw} onSubmit={() => {
                  const r = checkZip(pw);
                  if (r.ok) unlockZip();
                  else { spend('wrongPassword'); setNudge(r.nudge); }
                }} placeholder="zip password" />
                {nudge ? <Text style={styles.body}>{nudge}</Text> : null}
              </>
            )}
          </View>
        ) : null}
      </ScrollView>
    </View>
  );
}

export function PaintDino({ name }: { name: string }) {
  return (
    <View style={styles.paint}>
      <Text style={styles.small}>{name}</Text>
      <View style={styles.canvas}>
        <View style={styles.dinoHead} />
        <View style={styles.dinoBody} />
        <View style={styles.dinoTail} />
        <Text style={styles.dinoLabel}>RAWR</Text>
      </View>
      <Text style={styles.small}>High score on Mines, next to this: OWEN.</Text>
    </View>
  );
}

export function Mines() {
  const cells = Array.from({ length: 48 }, (_, i) => (i % 7 === 0 ? 'x' : i % 5 === 0 ? '2' : ''));
  return (
    <View style={{ padding: 8, backgroundColor: '#bdbdbd', flex: 1 }}>
      <Text style={{ fontFamily: uiBold }}>Mines</Text>
      <Text style={styles.alert}>High score: OWEN 0140</Text>
      <View style={styles.mineGrid}>
        {cells.map((c, i) => (
          <View key={i} style={styles.mineCell}><Text style={{ fontFamily: mono }}>{c}</Text></View>
        ))}
      </View>
    </View>
  );
}

export function MailView() {
  const elapsed = useRun((s) => s.elapsed);
  const mailIn = useRun((s) => s.mailIn);
  const unlockMail = useRun((s) => s.unlockMail);
  const spend = useRun((s) => s.spend);
  const [pw, setPw] = useState('');
  const [nudge, setNudge] = useState('');
  const [open, setOpen] = useState<string | null>(null);
  const visible = MAIL.filter((m) => elapsed >= m.atMinute);
  if (!mailIn) {
    return (
      <View style={{ padding: 12, gap: 8, backgroundColor: '#fff' }}>
        <Text style={{ fontFamily: uiBold, fontSize: 22, color: '#c45500' }}>Coldmail</Text>
        <Text style={styles.body}>dani_rawrxo@coldmail.com is on this computer. The password is gone. The security question is still the one she picked in 2006.</Text>
        <Text style={styles.alert}>Security question: first pet?</Text>
        <Text style={styles.small}>A paint file in My Pictures is named like a funeral. A bulletin on her profile answers surveys out loud.</Text>
        <Field value={pw} onChange={setPw} onSubmit={() => {
          const r = checkPet(pw);
          if (r.ok) unlockMail();
          else { spend('wrongPassword'); setNudge(r.nudge); }
        }} placeholder="first pet" />
        {nudge ? <Text>{nudge}</Text> : null}
      </View>
    );
  }
  const msg = visible.find((m) => m.id === open);
  return (
    <View style={{ flex: 1, backgroundColor: '#fff', padding: 8 }}>
      <Text style={{ fontFamily: uiBold, fontSize: 20, color: '#c45500' }}>Coldmail · dani_rawrxo</Text>
      {!msg ? visible.map((m) => (
        <Pressable key={m.id} onPress={() => { spend('readFile'); setOpen(m.id); }} style={styles.fileRow}>
          <Text style={{ fontFamily: uiBold }}>{m.subject}</Text>
          <Text style={styles.small}>{m.from}</Text>
        </Pressable>
      )) : (
        <View>
          <Pressable onPress={() => setOpen(null)}><Text style={styles.link}>Back</Text></Pressable>
          <Text style={{ fontFamily: uiBold, fontSize: 16 }}>{msg.subject}</Text>
          <Text style={styles.small}>{msg.from}</Text>
          <Text style={styles.doc}>{msg.body}</Text>
        </View>
      )}
      {!visible.some((m) => m.id === 'shutdown') ? <Text style={styles.small}>No new mail from OurSpace yet. The clock has not reached the notice.</Text> : null}
    </View>
  );
}

export function Bim() {
  const [logId, setLogId] = useState<string | null>(null);
  const spend = useRun((s) => s.spend);
  const log = LOGS.find((l) => l.id === logId);
  useEffect(() => {
    effect('sfx/bim-door-open');
    return () => {
      effect('sfx/bim-door-close');
    };
  }, [logId]);
  return (
    <View style={{ flex: 1, flexDirection: 'row', backgroundColor: '#d6e4c8' }}>
      <ScrollView style={{ width: 220, backgroundColor: '#fff', borderRightWidth: 1, borderColor: '#8aa' }}>
        <Text style={styles.bimHead}>sharpieheartx</Text>
        <Text style={styles.small}>Away: {DANI_AWAYS[0]}</Text>
        {DANI_AWAYS.slice(1).map((a) => <Text key={a} style={styles.small}>earlier: {a}</Text>)}
        <Text style={[styles.bimHead, { marginTop: 8 }]}>Buddies</Text>
        <Text style={styles.small}>BIM has been offline for years. This is what she saved.</Text>
        {BUDDIES.map((b) => (
          <View key={b.id} style={{ padding: 6 }}>
            <Text style={{ fontFamily: uiBold }}>{b.online ? '●' : '○'} {b.name}</Text>
            <Text style={styles.small}>{b.screen}</Text>
            <Text style={{ fontFamily: comic, fontSize: 12 }}>{b.away}</Text>
          </View>
        ))}
      </ScrollView>
      <ScrollView style={{ flex: 1 }} contentContainerStyle={{ padding: 8, gap: 6 }}>
        <Text style={{ fontFamily: uiBold }}>Saved logs</Text>
        {!log ? LOGS.map((l) => (
          <Pressable key={l.id} style={styles.fileRow} onPress={() => { spend('readLog'); setLogId(l.id); }}>
            <Text style={{ fontFamily: uiBold }}>{l.with}</Text>
            <Text style={styles.small}>{l.when}</Text>
          </Pressable>
        )) : (
          <View>
            <Pressable onPress={() => setLogId(null)}><Text style={styles.link}>Close log</Text></Pressable>
            <Text style={styles.small}>{log.when}</Text>
            {log.lines.map((line, i) => (
              <Text key={i} style={styles.doc}><Text style={{ fontFamily: uiBold }}>{line.who}: </Text>{line.text}</Text>
            ))}
          </View>
        )}
      </ScrollView>
    </View>
  );
}

export function PhoneApp() {
  const [thread, setThread] = useState<string | null>(null);
  const [tab, setTab] = useState<'texts' | 'wallet' | 'roll'>('texts');
  const dialogue = useRun((s) => s.dialogue);
  const readThreads = useRun((s) => s.readThreads);
  const readThread = useRun((s) => s.readThread);
  const askHint = useRun((s) => s.askHint);
  const asked = useRun((s) => s.askedHints);
  const discover = useRun((s) => s.discover);
  const frozen = useRun((s) => s.frozen);
  const def = THREADS.find((t) => t.id === thread);
  const extra = dialogue.filter((d) => d.thread === thread);
  return (
    <View style={styles.phone}>
      <View style={styles.news}>
        <Text style={styles.newsText}>OurSpace will permanently delete accounts inactive since before 2016. Seven days. The porch light is on. It is on a timer.</Text>
      </View>
      <View style={styles.row}>
        {(['texts', 'wallet', 'roll'] as const).map((t) => (
          <Pressable key={t} onPress={() => setTab(t)} style={[styles.tab, tab === t && styles.tabOn]}>
            <Text style={{ fontFamily: uiBold, fontSize: 12 }}>{t}</Text>
          </Pressable>
        ))}
      </View>
      {tab === 'wallet' ? (
        <Pressable onPress={() => discover('saw-license')} style={styles.license}>
          <Text style={styles.small}>OHIO · DRIVER LICENSE</Text>
          <Text style={{ fontFamily: uiBold, fontSize: 18 }}>OWEN MERCER</Text>
          <Text style={styles.body}>DOB 11/02/1997</Text>
          <Text style={styles.small}>He still writes it 1102 on forms. Tap the card so he looks.</Text>
        </Pressable>
      ) : null}
      {tab === 'roll' ? (
        <View style={{ padding: 8 }}>
          <PhotoLook shot={{ id: 'book', art: 'll/littlest-rex', camera: 'digicam', caption: 'Classroom shelf. Anonymous donor, 2023. Sharpie stars on the cover.', quirks: ['no-stamp'] }} width={240} />
          <Text style={styles.small}>He does not know why the stars matter yet.</Text>
        </View>
      ) : null}
      {tab === 'texts' && !def ? (
        <ScrollView>
          {THREADS.map((t) => {
            const unread = readThreads.includes(t.id) ? 0 : t.unread;
            return (
              <Pressable key={t.id} style={styles.thread} onPress={() => { setThread(t.id); readThread(t.id); }}>
                <Text style={{ fontFamily: uiBold, color: '#fff' }}>{t.title}{t.quiet ? ' · saved' : ''}</Text>
                <Text style={{ fontFamily: ui, fontSize: 11, color: '#bbb' }} numberOfLines={1}>{t.preview}</Text>
                {unread > 0 ? <Text style={styles.badge}>{unread}</Text> : null}
              </Pressable>
            );
          })}
        </ScrollView>
      ) : null}
      {tab === 'texts' && def ? (
        <ScrollView contentContainerStyle={{ padding: 8, gap: 6 }}>
          <Pressable onPress={() => setThread(null)}><Text style={styles.link}>All texts</Text></Pressable>
          {def.quiet ? <Text style={styles.small}>No new messages. She died in November. He opens the thread anyway.</Text> : null}
          {def.messages.map((m) => (
            <View key={m.id} style={[styles.bubble, m.from === 'owen' ? styles.mine : styles.theirs]}>
              <Text style={styles.phoneText}>{m.text}</Text>
            </View>
          ))}
          {extra.map((m) => (
            <View key={m.id} style={[styles.bubble, m.from === 'owen' ? styles.mine : styles.theirs]}>
              <Text style={styles.phoneText}>{m.text}</Text>
            </View>
          ))}
          {def.id === 'marcus' ? (
            <View style={{ gap: 4, marginTop: 8 }}>
              <Text style={styles.small}>Ask Marcus. He nudges. He does not hand over the password.</Text>
              {HINTS.map((h) => (
                <Pressable key={h.kind} disabled={asked.includes(h.kind) || frozen} onPress={() => askHint(h.kind)} style={styles.btn}>
                  <Text style={styles.btnText}>{asked.includes(h.kind) ? `asked: ${h.label}` : h.label}</Text>
                </Pressable>
              ))}
              {frozen ? <Text style={styles.small}>The clock is stopped. Marcus can wait.</Text> : null}
            </View>
          ) : null}
        </ScrollView>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  amp: { flex: 1, backgroundColor: '#2a2e28', padding: 8, gap: 4, borderWidth: 3, borderColor: '#6a7058', borderRadius: 6 },
  ampTitle: { color: '#d6ff6a', fontFamily: uiBold, letterSpacing: 3, backgroundColor: '#10140c', padding: 6, borderWidth: 2, borderColor: '#3a4030' },
  ampNow: { color: '#b6ff4a', fontFamily: mono, fontSize: 14, backgroundColor: '#0c1208', padding: 8, borderWidth: 2, borderColor: '#1a3a12' },
  ampArtist: { color: '#9c9', fontFamily: ui, fontSize: 12 },
  ampNote: { color: '#d7e8c4', fontFamily: ui, fontSize: 12, lineHeight: 16 },
  phoneText: { color: '#f2f2f2', fontFamily: ui, fontSize: 13, lineHeight: 18 },
  alert: { color: '#ffb703', fontFamily: uiBold, fontSize: 13 },
  body: { fontFamily: ui, fontSize: 13, color: '#222', lineHeight: 18 },
  row: { flexDirection: 'row', gap: 6 },
  btn: { backgroundColor: xp.blue, paddingHorizontal: 10, paddingVertical: 6, alignSelf: 'flex-start' },
  btnText: { color: '#fff', fontFamily: uiBold, fontSize: 12 },
  track: { paddingVertical: 4, borderTopWidth: 1, borderTopColor: '#333' },
  trackOn: { backgroundColor: '#24301c' },
  trackTitle: { color: '#efe', fontFamily: mono, fontSize: 12 },
  small: { fontFamily: ui, fontSize: 11, color: '#555' },
  side: { width: 150, backgroundColor: '#ece9d8', padding: 6, gap: 4 },
  sideItem: { paddingVertical: 6 },
  fileRow: { paddingVertical: 6, borderBottomWidth: 1, borderBottomColor: '#ddd' },
  doc: { fontFamily: serifish(), fontSize: 14, lineHeight: 20, color: '#222' },
  paint: { padding: 8 },
  canvas: { height: 180, backgroundColor: '#f4efe4', borderWidth: 1, borderColor: '#888' },
  dinoHead: { position: 'absolute', left: 80, top: 30, width: 70, height: 48, backgroundColor: '#3d7a3a', borderRadius: 10 },
  dinoBody: { position: 'absolute', left: 110, top: 60, width: 90, height: 40, backgroundColor: '#2f6b2c' },
  dinoTail: { position: 'absolute', left: 190, top: 70, width: 50, height: 12, backgroundColor: '#2f6b2c' },
  dinoLabel: { position: 'absolute', left: 90, top: 120, fontFamily: comic, fontSize: 22, color: '#163' },
  mineGrid: { flexDirection: 'row', flexWrap: 'wrap', width: 280 },
  mineCell: { width: 28, height: 28, borderWidth: 1, borderColor: '#888', backgroundColor: '#ddd', alignItems: 'center', justifyContent: 'center' },
  link: { color: '#0645ad', fontFamily: ui, textDecorationLine: 'underline', marginBottom: 6 },
  bimHead: { fontFamily: uiBold, backgroundColor: '#6a8f4e', color: '#fff', padding: 4 },
  phone: { flex: 1, backgroundColor: '#0e0f12' },
  news: { backgroundColor: '#1c2430', padding: 8 },
  newsText: { color: '#d5e4ff', fontFamily: ui, fontSize: 12 },
  tab: { paddingHorizontal: 8, paddingVertical: 4, backgroundColor: '#222' },
  tabOn: { backgroundColor: '#345' },
  thread: { padding: 10, borderBottomWidth: 1, borderBottomColor: '#222' },
  badge: { position: 'absolute', right: 10, top: 10, color: '#fff', backgroundColor: '#e85d04', overflow: 'hidden', paddingHorizontal: 6, fontFamily: uiBold },
  bubble: { maxWidth: '90%', padding: 8, borderRadius: 10 },
  theirs: { backgroundColor: '#222', alignSelf: 'flex-start' },
  mine: { backgroundColor: '#1f4b32', alignSelf: 'flex-end' },
  license: { margin: 12, backgroundColor: '#f3e6c8', padding: 12, borderRadius: 8, gap: 4 },
});

function serifish() {
  return 'Georgia';
}
