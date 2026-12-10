import { useEffect, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { effect } from '@joist/audio/sound';
import { checkOs } from '@game/content/puzzles';
import { shutdownLine } from '@game/content/costs';
import { NOTES } from '@game/content/world';
import { useRun } from '@game/state';
import { EpiloguePage } from '../apps/Web2006';
import { PhotoLook } from '../photo/PhotoLook';
import { Field } from '../input/keys';
import { Bim, FilesApp, MailView, Mines, PaintDino, PhoneApp, Wavamp } from '../apps/Local';
import { Voyager } from '../apps/Voyager';
import { comic, mono, ui, uiBold, xp } from '../ui/type';
import { DeskIcon, DesktopWallpaper, LunaBar, PixelIcon, StartMenu, Sticky, Taskbar, useTrayClock } from './chrome';

export function Stage() {
  const phase = useRun((s) => s.phase);
  if (phase === 'boot') return <Boot />;
  if (phase === 'room' || phase === 'login') return <Room />;
  return <Desktop />;
}

function Boot() {
  const setPhase = useRun((s) => s.setPhase);
  const [line, setLine] = useState(0);
  const lines = [
    'Panes Personal Computer',
    'Copyright 1981-2005 Panes Corp.',
    'Memory test: 512 MB OK',
    'DSL link: up. Somebody left it plugged in.',
    'Starting Panes XP...',
  ];
  useEffect(() => {
    effect('sfx/startup-chime');
    const t = setInterval(() => setLine((n) => n + 1), 500);
    const done = setTimeout(() => setPhase('room'), 3200);
    return () => {
      clearInterval(t);
      clearTimeout(done);
    };
  }, [setPhase]);
  return (
    <Pressable style={styles.boot} onPress={() => setPhase('room')}>
      <Text style={styles.bootNote}>A 17+ story. Predatory behavior is implied, never shown.</Text>
      {lines.slice(0, line + 1).map((l) => (
        <Text key={l} style={styles.bootLine}>{l}</Text>
      ))}
      <Text style={styles.bootSkip}>tap to skip</Text>
    </Pressable>
  );
}

function Room() {
  const phase = useRun((s) => s.phase);
  const setPhase = useRun((s) => s.setPhase);
  const discover = useRun((s) => s.discover);
  const spend = useRun((s) => s.spend);
  const unlockOs = useRun((s) => s.unlockOs);
  const [pw, setPw] = useState('');
  const [nudge, setNudge] = useState('');
  const [look, setLook] = useState(phase === 'room');
  const submit = () => {
    const r = checkOs(pw);
    if (r.ok) {
      unlockOs();
      return;
    }
    spend('wrongPassword');
    setNudge(r.nudge);
  };
  return (
    <View style={styles.room}>
      <View style={styles.cork}>
        <Text style={styles.corkTitle}>corkboard</Text>
        <Pressable onPress={() => { spend('look'); discover('saw-strip'); setLook(true); }}>
          <PhotoLook
            shot={{ id: 'strip', art: 'll/dani-owen-photobooth', camera: 'photobooth', caption: 'ME + MY #1 ★ LIL REX', quirks: ['no-stamp'] }}
            width={180}
          />
        </Pressable>
        <Text style={styles.sharpie}>ME + MY #1 ★ LIL REX</Text>
        {look ? <Text style={styles.owen}>She called me Rex. I'd forgotten that.</Text> : <Text style={styles.small}>Tap the strip.</Text>}
        <Text style={styles.small}>Christmas lights. A studded belt on the bedpost. The beige tower is warm, like it has been on before.</Text>
      </View>
      <View style={styles.monitor}>
        <View style={styles.bezel}>
          {phase === 'room' ? (
            <Pressable style={styles.power} onPress={() => setPhase('login')}>
              <Text style={styles.powerText}>The tower is humming. Press power.</Text>
            </Pressable>
          ) : (
            <View style={styles.login}>
              <Text style={styles.loginBrand}>Panes XP</Text>
              <Text style={styles.loginUser}>dani</Text>
              <Field value={pw} onChange={setPw} onSubmit={submit} placeholder="password" secure light />
              <Pressable onPress={submit} style={styles.go}><Text style={styles.goText}>log on</Text></Pressable>
              <Text style={styles.hint}>password hint: my #1 (lowercase, no spaces)</Text>
              {nudge ? <Text style={styles.nudge}>{nudge}</Text> : null}
            </View>
          )}
        </View>
        <Text style={styles.bezelNote}>os pw = fave song (1 word) + his bday</Text>
      </View>
    </View>
  );
}

function Desktop() {
  const windowId = useRun((s) => s.windowId);
  const openWindow = useRun((s) => s.openWindow);
  const closeWindow = useRun((s) => s.closeWindow);
  const setFiles = useRun((s) => s.setFiles);
  const elapsed = useRun((s) => s.elapsed);
  const frozen = useRun((s) => s.frozen);
  const discoveries = useRun((s) => s.discoveries);
  const discover = useRun((s) => s.discover);
  const toasts = useRun((s) => s.toasts);
  const dismissToast = useRun((s) => s.dismissToast);
  const paywall = useRun((s) => s.paywall);
  const epilogue = useRun((s) => s.epilogue);
  useEffect(() => {
    discover('saw-sticky');
  }, [discover]);
  const setPhase = useRun((s) => s.setPhase);
  const notes = NOTES.filter((n) => discoveries.includes(n.discovery) && n.id !== 'plan');
  const [startOpen, setStartOpen] = useState(false);
  const [selected, setSelected] = useState<string | null>(null);
  const clock = useTrayClock();
  const openFromMenu = (id: string) => {
    if (id === 'docs') setFiles('docs', null);
    else if (id === 'pics') setFiles('pictures', null);
    else if (id === 'recycle') setFiles('recycle', null);
    else openWindow(id as 'voyager');
  };
  const icons = [
    ['voyager', 'Internet Voyager'],
    ['docs', 'My Documents'],
    ['pics', 'My Pictures'],
    ['wavamp', 'Wavamp'],
    ['bim', 'BIM'],
    ['mail', 'Coldmail'],
    ['paint', 'Paint'],
    ['mines', 'Mines'],
    ['recycle', 'Recycle Bin'],
  ] as const;
  return (
    <View style={styles.desk}>
      <View style={StyleSheet.absoluteFill}><DesktopWallpaper /></View>
      {windowId ? (
        <View style={styles.window}>
          <LunaBar title={titleFor(windowId)} icon={windowId === 'voyager' ? 'ourspace' : undefined} onMin={closeWindow} onMax={() => undefined} onClose={closeWindow} />
          <View style={{ flex: 1, backgroundColor: '#ece9d8' }}>
            {windowId === 'voyager' ? <Voyager /> : null}
            {windowId === 'wavamp' ? <Wavamp /> : null}
            {windowId === 'bim' ? <Bim /> : null}
            {windowId === 'phone' ? <PhoneApp /> : null}
            {windowId === 'files' ? <FilesApp /> : null}
            {windowId === 'mail' ? <MailView /> : null}
            {windowId === 'paint' ? <PaintDino name="OWENS DINO PICTUR.bmp" /> : null}
            {windowId === 'mines' ? <Mines /> : null}
          </View>
        </View>
      ) : (
        <View style={styles.icons}>
          {icons.map(([id, label]) => (
            <DeskIcon
              key={id}
              name={id}
              label={label}
              selected={selected === id}
              onPress={() => {
                setSelected(id);
                openFromMenu(id);
              }}
            />
          ))}
        </View>
      )}
      {!windowId ? (
        <View style={styles.notes}>
          <Sticky tone="yellow" rotate="2deg" text="DONT FORGET: charger. cash from the tin. leave the nano 4 R. delete hist??" />
          <Sticky tone="pink" rotate="-3deg" text="os pw = fave song (1 word) + his bday" />
          {notes.slice(-1).map((n) => (
            <Sticky key={n.id} tone="cream" rotate="1deg" text={n.text} />
          ))}
        </View>
      ) : null}
      {toasts[0] ? (
        <Pressable style={styles.toast} onPress={dismissToast}>
          <Text style={styles.toastText}>{toasts[0]}</Text>
        </Pressable>
      ) : null}
      {paywall ? <Paywall /> : null}
      {epilogue ? (
        <ScrollView style={[StyleSheet.absoluteFill, { backgroundColor: '#111', zIndex: 5 }]}>
          <EpiloguePage />
        </ScrollView>
      ) : null}
      {startOpen ? (
        <StartMenu
          onClose={() => setStartOpen(false)}
          onPick={openFromMenu}
          onLogOff={() => { setStartOpen(false); setPhase('login'); }}
          onTurnOff={() => { setStartOpen(false); setPhase('boot'); }}
        />
      ) : null}
      <Taskbar
        clock={clock}
        trayNote={shutdownLine(elapsed, frozen).replace('OurSpace will be shutting down in ', 'OS ')}
        startOpen={startOpen}
        onStart={() => setStartOpen((v) => !v)}
      >
        <TaskChip label="Voyager" icon="voyager" on={windowId === 'voyager'} onPress={() => openWindow('voyager')} />
        <TaskChip label="Wavamp" icon="wavamp" on={windowId === 'wavamp'} onPress={() => openWindow('wavamp')} />
        <TaskChip label="BIM" icon="bim" on={windowId === 'bim'} onPress={() => openWindow('bim')} />
        <TaskChip label="Files" icon="docs" on={windowId === 'files'} onPress={() => setFiles('docs', null)} />
        <TaskChip label="Phone" icon="phone" on={windowId === 'phone'} onPress={() => openWindow('phone')} />
      </Taskbar>
    </View>
  );
}

function TaskChip({ label, icon, on, onPress }: { label: string; icon: string; on: boolean; onPress: () => void }) {
  return (
    <Pressable onPress={onPress} style={[styles.taskBtn, on && styles.taskOn]}>
      <View style={{ width: 18, height: 18, overflow: 'hidden' }}>
        <View style={{ transform: [{ scale: 0.55 }], marginLeft: -7, marginTop: -7 }}>
          <PixelIcon name={icon} />
        </View>
      </View>
      <Text style={styles.taskText}>{label}</Text>
    </Pressable>
  );
}

function Paywall() {
  const dismiss = useRun((s) => s.dismissPaywall);
  const unlock = useRun((s) => s.unlockGame);
  return (
    <View style={styles.pay}>
      <Text style={styles.payKicker}>LAST LOGIN</Text>
      <Text style={styles.payTitle}>November 2 is his birthday.</Text>
      <Text style={[styles.payBody, { color: '#f6d5ea' }]}>Someone logged in as Dani on his fourteenth birthday, five years after she disappeared. The free part of the story ends on that. The rest of her world is one unlock, entitlement last_login_full. The clock stays stopped until then.</Text>
      <Pressable style={styles.go} onPress={unlock}><Text style={styles.goText}>Dev: mark unlocked on this computer</Text></Pressable>
      <Text style={styles.small}>Tom sets the real price in RevenueCat. This build does not sell Case Club.</Text>
      <Pressable onPress={dismiss}><Text style={styles.link}>Not now. Leave the clock stopped and keep looking.</Text></Pressable>
    </View>
  );
}

function Bliss() {
  return (
    <View style={StyleSheet.absoluteFill}>
      <View style={{ flex: 1.2, backgroundColor: '#67b7e8' }} />
      <View style={{ flex: 1, backgroundColor: '#3f9d45' }} />
      <View style={styles.cloud} />
    </View>
  );
}

function Icon({ label, onPress, color }: { label: string; onPress: () => void; color: string }) {
  return (
    <Pressable onPress={onPress} style={styles.icon}>
      <View style={[styles.glyph, { backgroundColor: color }]} />
      <Text style={styles.iconLabel}>{label}</Text>
    </Pressable>
  );
}

function TaskButton({ label, onPress, on }: { label: string; onPress: () => void; on: boolean }) {
  return (
    <Pressable onPress={onPress} style={[styles.taskBtn, on && styles.taskOn]}>
      <Text style={styles.taskText}>{label}</Text>
    </Pressable>
  );
}

function titleFor(id: string): string {
  if (id === 'voyager') return 'Internet Voyager';
  if (id === 'wavamp') return 'Wavamp';
  if (id === 'bim') return 'BIM';
  if (id === 'phone') return 'Owen · phone';
  if (id === 'files') return 'My Computer';
  if (id === 'mail') return 'Coldmail';
  if (id === 'paint') return 'Paint';
  if (id === 'mines') return 'Mines';
  return id;
}

const styles = StyleSheet.create({
  boot: { flex: 1, backgroundColor: '#000', padding: 18 },
  bootLine: { color: '#d8ffe0', fontFamily: mono, fontSize: 14, marginBottom: 4 },
  bootNote: { color: '#888', fontFamily: ui, fontSize: 12, marginBottom: 12 },
  bootSkip: { color: '#555', fontFamily: ui, marginTop: 16 },
  room: { flex: 1, flexDirection: 'row', backgroundColor: '#2a211c' },
  cork: { width: 220, backgroundColor: '#8c5a3c', padding: 8, gap: 6 },
  corkTitle: { fontFamily: uiBold, color: '#fff' },
  sharpie: { fontFamily: comic, color: '#111', backgroundColor: '#f4e4a8', padding: 4 },
  owen: { fontFamily: serifNote(), color: '#2b2118', backgroundColor: '#f7f1e4', padding: 6, fontSize: 13 },
  small: { fontFamily: ui, fontSize: 11, color: '#333' },
  monitor: { flex: 1, padding: 10, justifyContent: 'center' },
  bezel: { flex: 1, backgroundColor: '#1a1c1f', borderWidth: 10, borderColor: '#c8c2b4', borderRadius: 8, overflow: 'hidden' },
  bezelNote: { alignSelf: 'flex-end', backgroundColor: '#fff4a3', fontFamily: comic, padding: 6, marginTop: 6, transform: [{ rotate: '-2deg' }] },
  power: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  powerText: { color: '#9cf', fontFamily: ui, fontSize: 16 },
  login: { flex: 1, alignItems: 'center', justifyContent: 'center', gap: 8, backgroundColor: '#2458b5' },
  loginBrand: { color: '#fff', fontFamily: uiBold, fontSize: 28 },
  loginUser: { color: '#fff', fontFamily: ui, fontSize: 18 },
  hint: { color: '#d5e4ff', fontFamily: ui, fontSize: 12 },
  nudge: { color: '#fff4a3', fontFamily: ui, fontSize: 13, paddingHorizontal: 16, textAlign: 'center' },
  go: { backgroundColor: '#0d3f8f', paddingHorizontal: 12, paddingVertical: 6 },
  goText: { color: '#fff', fontFamily: uiBold },
  desk: { flex: 1 },
  icons: { position: 'absolute', left: 4, top: 4, width: 192, flexDirection: 'row', flexWrap: 'wrap', alignContent: 'flex-start' },
  icon: { alignItems: 'center', gap: 2 },
  glyph: { width: 36, height: 36, borderRadius: 4, borderWidth: 1, borderColor: 'rgba(0,0,0,0.3)' },
  iconLabel: { color: '#fff', fontFamily: ui, fontSize: 11, textAlign: 'center', textShadowColor: '#000', textShadowRadius: 3 },
  notes: { position: 'absolute', right: 12, top: 16, width: 210, gap: 8 },
  sticky: { backgroundColor: '#fff4a3', padding: 8, transform: [{ rotate: '2deg' }] },
  sticky2: { backgroundColor: '#ffd6ea', transform: [{ rotate: '-2deg' }] },
  stickyText: { fontFamily: comic, fontSize: 14, color: '#222' },
  owenNote: { backgroundColor: '#f7f1e4', padding: 8 },
  owenText: { fontFamily: serifNote(), fontSize: 12, color: '#222' },
  window: { flex: 1, margin: 6, marginBottom: 46, backgroundColor: xp.window, borderWidth: 3, borderColor: xp.blue },
  titlebar: { height: 28, backgroundColor: xp.blue, flexDirection: 'row', alignItems: 'center', paddingLeft: 8 },
  title: { flex: 1, color: '#fff', fontFamily: uiBold, fontSize: 13 },
  x: { width: 28, height: 22, backgroundColor: '#c00', alignItems: 'center', justifyContent: 'center', marginRight: 4 },
  xText: { color: '#fff', fontFamily: uiBold },
  task: { position: 'absolute', left: 0, right: 0, bottom: 0, height: 40, zIndex: 5, backgroundColor: xp.task, flexDirection: 'row', alignItems: 'center', paddingHorizontal: 4, gap: 4 },
  start: { backgroundColor: xp.green, paddingHorizontal: 10, paddingVertical: 6, borderRadius: 4 },
  startText: { color: '#fff', fontFamily: uiBold },
  taskBtn: { flexDirection: 'row', alignItems: 'center', gap: 4, backgroundColor: 'rgba(255,255,255,0.12)', paddingHorizontal: 8, paddingVertical: 4, borderRadius: 3, marginRight: 4, borderWidth: 1, borderColor: 'rgba(255,255,255,0.2)' },
  taskOn: { backgroundColor: 'rgba(8,40,120,0.55)' },
  taskText: { color: '#fff', fontFamily: ui, fontSize: 12 },
  tray: { color: '#fff', fontFamily: ui, fontSize: 10, maxWidth: 220, textAlign: 'right', paddingRight: 4 },
  toast: { position: 'absolute', right: 8, bottom: 48, maxWidth: 280, backgroundColor: '#fff8d6', borderWidth: 2, borderColor: '#c9a227', padding: 8 },
  toastText: { fontFamily: ui, fontSize: 12, color: '#3a2e00' },
  cloud: { position: 'absolute', left: '40%', top: '18%', width: 90, height: 36, borderRadius: 20, backgroundColor: 'rgba(255,255,255,0.85)' },
  pay: { position: 'absolute', left: 24, right: 24, top: 36, backgroundColor: '#140810', borderWidth: 2, borderColor: '#ff4fa3', padding: 14, gap: 8 },
  payKicker: { color: '#ff4fa3', fontFamily: uiBold, letterSpacing: 2 },
  payTitle: { color: '#fff', fontFamily: uiBold, fontSize: 20 },
  payBody: { color: '#f6d5ea', fontFamily: ui, fontSize: 14, lineHeight: 20 },
  link: { color: '#9cf', fontFamily: ui, textDecorationLine: 'underline' },
});

function serifNote() {
  return 'Georgia';
}
