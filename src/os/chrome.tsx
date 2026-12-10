import { useEffect, useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import Svg, { Defs, Ellipse, LinearGradient, Path, Rect, Stop } from 'react-native-svg';
import { hasArt, Picture } from '@joist/media/Picture';
import { formatTime, useStoryTime } from '@joist/harbor/clock';
import { comic, ui, uiBold } from '../ui/type';

const WALLPAPER_KEY = 'll/dani-desktop-wallpaper';

export function DesktopWallpaper() {
  if (hasArt(WALLPAPER_KEY)) return <Picture art={WALLPAPER_KEY} fill />;
  return (
    <Svg width="100%" height="100%" viewBox="0 0 1280 800" preserveAspectRatio="xMidYMid slice">
      <Defs>
        <LinearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
          <Stop offset="0" stopColor="#0d4f9c" />
          <Stop offset="0.35" stopColor="#3d92d8" />
          <Stop offset="0.62" stopColor="#8ec8ee" />
          <Stop offset="0.78" stopColor="#d4eefb" />
        </LinearGradient>
        <LinearGradient id="hill" x1="0" y1="0" x2="0" y2="1">
          <Stop offset="0" stopColor="#8fce55" />
          <Stop offset="0.45" stopColor="#4f9a34" />
          <Stop offset="1" stopColor="#2c6b22" />
        </LinearGradient>
        <LinearGradient id="hill2" x1="0" y1="0" x2="0" y2="1">
          <Stop offset="0" stopColor="#6aaf40" />
          <Stop offset="1" stopColor="#24581c" />
        </LinearGradient>
      </Defs>
      <Rect width="1280" height="800" fill="url(#sky)" />
      <Ellipse cx="180" cy="150" rx="110" ry="38" fill="#ffffff" opacity="0.92" />
      <Ellipse cx="250" cy="140" rx="70" ry="30" fill="#ffffff" opacity="0.8" />
      <Ellipse cx="860" cy="120" rx="130" ry="40" fill="#ffffff" opacity="0.88" />
      <Ellipse cx="980" cy="108" rx="80" ry="28" fill="#f4fbff" opacity="0.75" />
      <Ellipse cx="560" cy="200" rx="90" ry="26" fill="#ffffff" opacity="0.55" />
      <Path d="M0 470 C 180 390, 340 520, 560 450 C 780 380, 980 530, 1280 430 L 1280 800 L 0 800 Z" fill="url(#hill)" />
      <Path d="M0 560 C 220 500, 480 620, 760 540 C 980 480, 1140 600, 1280 540 L 1280 800 L 0 800 Z" fill="url(#hill2)" opacity="0.85" />
      <Ellipse cx="420" cy="610" rx="180" ry="28" fill="#1f4e18" opacity="0.18" />
    </Svg>
  );
}

export function LunaBar({ title, onMin, onMax, onClose }: { title: string; onMin: () => void; onMax: () => void; onClose: () => void }) {
  return (
    <View style={styles.luna}>
      <Svg style={StyleSheet.absoluteFill} viewBox="0 0 400 30" preserveAspectRatio="none">
        <Defs>
          <LinearGradient id="luna" x1="0" y1="0" x2="0" y2="1">
            <Stop offset="0" stopColor="#3a8eef" />
            <Stop offset="0.42" stopColor="#1b6fe0" />
            <Stop offset="0.5" stopColor="#0c5ad0" />
            <Stop offset="1" stopColor="#0848b8" />
          </LinearGradient>
        </Defs>
        <Rect width="400" height="30" fill="url(#luna)" />
        <Rect x="0" y="0" width="400" height="1" fill="#9ecbff" opacity="0.7" />
      </Svg>
      <Text style={styles.lunaTitle} numberOfLines={1}>{title}</Text>
      <CaptionButton kind="min" onPress={onMin} />
      <CaptionButton kind="max" onPress={onMax} />
      <CaptionButton kind="close" onPress={onClose} />
    </View>
  );
}

function CaptionButton({ kind, onPress }: { kind: 'min' | 'max' | 'close'; onPress: () => void }) {
  const red = kind === 'close';
  return (
    <Pressable onPress={onPress} style={[styles.cap, red && styles.capRed]}>
      <Text style={[styles.capGlyph, kind === 'close' && { color: '#fff' }]}>{kind === 'min' ? '_' : kind === 'max' ? '□' : '×'}</Text>
    </Pressable>
  );
}

export function Taskbar({
  children,
  clock,
  trayNote,
  startOpen,
  onStart,
}: {
  children: React.ReactNode;
  clock: string;
  trayNote: string;
  startOpen: boolean;
  onStart: () => void;
}) {
  return (
    <View style={styles.task}>
      <Svg style={StyleSheet.absoluteFill} viewBox="0 0 400 40" preserveAspectRatio="none">
        <Defs>
          <LinearGradient id="tb" x1="0" y1="0" x2="0" y2="1">
            <Stop offset="0" stopColor="#2a7eef" />
            <Stop offset="0.08" stopColor="#1a66d6" />
            <Stop offset="1" stopColor="#0b4cb8" />
          </LinearGradient>
        </Defs>
        <Rect width="400" height="40" fill="url(#tb)" />
      </Svg>
      <Pressable onPress={onStart} style={[styles.start, startOpen && styles.startOn]}>
        <PanesFlag />
        <Text style={styles.startText}>start</Text>
      </Pressable>
      {children}
      <View style={{ flex: 1 }} />
      <View style={styles.tray}>
        <TrayGlyph kind="net" />
        <TrayGlyph kind="vol" />
        <View>
          <Text style={styles.clock}>{clock}</Text>
          <Text style={styles.trayNote} numberOfLines={1}>{trayNote}</Text>
        </View>
      </View>
    </View>
  );
}

export function useTrayClock(): string {
  const now = useStoryTime();
  return formatTime(now);
}

function PanesFlag() {
  return (
    <Svg width={18} height={16} viewBox="0 0 18 16">
      <Rect x="1" y="1" width="7" height="6" rx="1" fill="#e23b2f" />
      <Rect x="10" y="1" width="7" height="6" rx="1" fill="#2f9e3a" />
      <Rect x="1" y="9" width="7" height="6" rx="1" fill="#1d6fd4" />
      <Rect x="10" y="9" width="7" height="6" rx="1" fill="#f0b429" />
    </Svg>
  );
}

function TrayGlyph({ kind }: { kind: 'net' | 'vol' }) {
  return (
    <Svg width={14} height={14} viewBox="0 0 14 14">
      {kind === 'net' ? (
        <>
          <Path d="M2 10 L7 4 L12 10" stroke="#e8f4ff" strokeWidth="1.4" fill="none" />
          <Path d="M4 10 L7 6.5 L10 10" stroke="#b7dcff" strokeWidth="1.2" fill="none" />
          <Rect x="6" y="10" width="2" height="2" fill="#fff" />
        </>
      ) : (
        <>
          <Path d="M2 6 H4 L7 3 V11 L4 8 H2 Z" fill="#e8f4ff" />
          <Path d="M9 5 Q11 7 9 9" stroke="#e8f4ff" strokeWidth="1.2" fill="none" />
        </>
      )}
    </Svg>
  );
}

export function StartMenu({ onPick, onClose }: { onPick: (id: string) => void; onClose: () => void }) {
  const items = [
    ['voyager', 'Internet Voyager'],
    ['wavamp', 'Wavamp'],
    ['bim', 'BIM'],
    ['docs', 'My Documents'],
    ['pics', 'My Pictures'],
    ['mail', 'Coldmail'],
    ['paint', 'Paint'],
    ['mines', 'Mines'],
    ['phone', 'Phone'],
    ['recycle', 'Recycle Bin'],
  ] as const;
  return (
    <View style={styles.menu}>
      <View style={styles.menuHead}>
        <Text style={styles.menuUser}>dani</Text>
        <Text style={styles.menuOs}>Panes XP</Text>
      </View>
      {items.map(([id, label]) => (
        <Pressable key={id} style={styles.menuRow} onPress={() => { onPick(id); onClose(); }}>
          <PixelIcon name={id} />
          <Text style={styles.menuLabel}>{label}</Text>
        </Pressable>
      ))}
    </View>
  );
}

export function DeskIcon({ name, label, selected, onPress }: { name: string; label: string; selected: boolean; onPress: () => void }) {
  return (
    <Pressable onPress={onPress} style={styles.deskIcon}>
      <PixelIcon name={name} />
      <Text style={[styles.deskLabel, selected && styles.deskLabelOn]} numberOfLines={2}>{label}</Text>
    </Pressable>
  );
}

export function PixelIcon({ name }: { name: string }) {
  return (
    <Svg width={32} height={32} viewBox="0 0 32 32">
      {name === 'voyager' ? <BrowserGlyph /> : null}
      {name === 'wavamp' ? <AmpGlyph /> : null}
      {name === 'bim' ? <ChatGlyph /> : null}
      {name === 'docs' || name === 'pics' ? <FolderGlyph tint={name === 'pics' ? '#3d8ee8' : '#f0b429'} /> : null}
      {name === 'recycle' ? <BinGlyph /> : null}
      {name === 'mail' ? <MailGlyph /> : null}
      {name === 'paint' ? <PaintGlyph /> : null}
      {name === 'mines' ? <MineGlyph /> : null}
      {name === 'phone' ? <PhoneGlyph /> : null}
    </Svg>
  );
}

function BrowserGlyph() {
  return (
    <>
      <Rect x="3" y="4" width="26" height="22" rx="2" fill="#0c4ea8" />
      <Rect x="5" y="8" width="22" height="16" fill="#e7f3ff" />
      <Rect x="5" y="4" width="22" height="4" fill="#3d8eef" />
      <Ellipse cx="16" cy="16" rx="6" ry="6" fill="#2f9e4a" />
      <Path d="M10 16 H22 M16 10 V22" stroke="#e7f3ff" strokeWidth="1.2" />
    </>
  );
}
function AmpGlyph() {
  return (
    <>
      <Rect x="4" y="6" width="24" height="18" rx="2" fill="#1c2418" stroke="#8aa06a" strokeWidth="1.5" />
      <Rect x="7" y="9" width="18" height="6" fill="#102010" />
      <Rect x="8" y="11" width="10" height="2" fill="#b6ff4a" />
      <Rect x="8" y="18" width="3" height="3" fill="#d0d4c8" />
      <Rect x="13" y="18" width="3" height="3" fill="#d0d4c8" />
      <Rect x="18" y="18" width="3" height="3" fill="#d0d4c8" />
    </>
  );
}
function ChatGlyph() {
  return (
    <>
      <Rect x="4" y="5" width="22" height="16" rx="3" fill="#f0b429" />
      <Path d="M8 21 L12 17 H8 Z" fill="#f0b429" />
      <Rect x="8" y="9" width="12" height="2" fill="#3a2a08" />
      <Rect x="8" y="13" width="8" height="2" fill="#3a2a08" />
    </>
  );
}
function FolderGlyph({ tint }: { tint: string }) {
  return (
    <>
      <Path d="M4 10 H12 L14 8 H26 V24 H4 Z" fill={tint} />
      <Path d="M4 12 H28 V25 H4 Z" fill={tint} opacity="0.85" />
      <Rect x="6" y="15" width="16" height="2" fill="#fff" opacity="0.35" />
    </>
  );
}
function BinGlyph() {
  return (
    <>
      <Rect x="8" y="7" width="16" height="3" rx="1" fill="#8aa0b8" />
      <Path d="M9 11 H23 L21 26 H11 Z" fill="#d5dde6" stroke="#5c6b7a" strokeWidth="1" />
      <Path d="M13 14 V23 M16 14 V23 M19 14 V23" stroke="#5c6b7a" strokeWidth="1" />
    </>
  );
}
function MailGlyph() {
  return (
    <>
      <Rect x="4" y="8" width="24" height="16" rx="1" fill="#e07a2f" />
      <Path d="M4 8 L16 18 L28 8" fill="none" stroke="#fff4e8" strokeWidth="1.6" />
    </>
  );
}
function PaintGlyph() {
  return (
    <>
      <Rect x="5" y="6" width="18" height="16" fill="#f4f7fb" stroke="#888" />
      <Path d="M8 18 L14 10 L20 18 Z" fill="#e85d9a" />
      <Rect x="22" y="16" width="6" height="10" fill="#333" />
      <Rect x="21" y="12" width="8" height="5" fill="#3d9a3a" />
    </>
  );
}
function MineGlyph() {
  return (
    <>
      <Rect x="6" y="6" width="20" height="20" fill="#c5ccd6" stroke="#666" />
      <Rect x="8" y="8" width="7" height="7" fill="#eee" />
      <Rect x="17" y="8" width="7" height="7" fill="#ddd" />
      <Rect x="8" y="17" width="7" height="7" fill="#ddd" />
      <Rect x="17" y="17" width="7" height="7" fill="#e24b3a" />
    </>
  );
}
function PhoneGlyph() {
  return (
    <>
      <Rect x="10" y="3" width="12" height="26" rx="2" fill="#222" />
      <Rect x="12" y="6" width="8" height="16" fill="#3d8eef" />
      <Rect x="14" y="24" width="4" height="2" rx="1" fill="#888" />
    </>
  );
}

export function Sticky({ text, tone, rotate }: { text: string; tone: 'yellow' | 'pink' | 'cream'; rotate: string }) {
  const bg = tone === 'yellow' ? '#ffe56a' : tone === 'pink' ? '#ffc2de' : '#f7f1e1';
  return (
    <View style={[styles.sticky, { backgroundColor: bg, transform: [{ rotate }] }]}>
      <View style={styles.pin} />
      <Text style={styles.stickyText}>{text}</Text>
    </View>
  );
}

export function Marquee({ text }: { text: string }) {
  const [x, setX] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setX((n) => (n + 2) % 800), 40);
    return () => clearInterval(t);
  }, []);
  return (
    <View style={styles.marquee}>
      <Text style={[styles.marqueeText, { transform: [{ translateX: 400 - x }] }]}>{text}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  luna: {
    height: 30,
    borderTopLeftRadius: 8,
    borderTopRightRadius: 8,
    overflow: 'hidden',
    flexDirection: 'row',
    alignItems: 'center',
    paddingLeft: 8,
    paddingRight: 4,
  },
  lunaTitle: { flex: 1, color: '#fff', fontFamily: uiBold, fontSize: 13, textShadowColor: 'rgba(0,0,40,0.45)', textShadowOffset: { width: 0, height: 1 }, textShadowRadius: 0 },
  cap: { width: 22, height: 20, marginLeft: 3, borderRadius: 3, backgroundColor: '#d7e4f5', borderWidth: 1, borderColor: '#f7fbff', alignItems: 'center', justifyContent: 'center' },
  capRed: { backgroundColor: '#e24b3a', borderColor: '#ffb0a6' },
  capGlyph: { color: '#123', fontFamily: uiBold, fontSize: 12, marginTop: -2 },
  task: { position: 'absolute', left: 0, right: 0, bottom: 0, height: 40, zIndex: 6, flexDirection: 'row', alignItems: 'center', paddingHorizontal: 4, overflow: 'hidden' },
  start: { flexDirection: 'row', alignItems: 'center', gap: 6, backgroundColor: '#3caf45', borderRadius: 12, paddingHorizontal: 10, paddingVertical: 5, borderWidth: 1, borderColor: '#b6f0a8', marginRight: 6 },
  startOn: { backgroundColor: '#2a8a34' },
  startText: { color: '#fff', fontFamily: uiBold, fontSize: 14, fontStyle: 'italic' },
  tray: { flexDirection: 'row', alignItems: 'center', gap: 6, backgroundColor: 'rgba(8,40,110,0.35)', paddingHorizontal: 8, height: 32, borderLeftWidth: 1, borderLeftColor: 'rgba(255,255,255,0.25)' },
  clock: { color: '#fff', fontFamily: uiBold, fontSize: 11, textAlign: 'right' },
  trayNote: { color: '#d6e8ff', fontFamily: ui, fontSize: 9, maxWidth: 150, textAlign: 'right' },
  menu: { position: 'absolute', left: 2, bottom: 42, width: 240, backgroundColor: '#fff', borderWidth: 1, borderColor: '#0b4cb8', zIndex: 8, shadowColor: '#000', shadowOpacity: 0.35, shadowRadius: 8, shadowOffset: { width: 2, height: 2 } },
  menuHead: { backgroundColor: '#0b4cb8', padding: 10 },
  menuUser: { color: '#fff', fontFamily: uiBold, fontSize: 16 },
  menuOs: { color: '#c5dcff', fontFamily: ui, fontSize: 11 },
  menuRow: { flexDirection: 'row', alignItems: 'center', gap: 8, paddingHorizontal: 8, paddingVertical: 5, borderBottomWidth: 1, borderBottomColor: '#e6e6e6' },
  menuLabel: { fontFamily: ui, fontSize: 13, color: '#123' },
  deskIcon: { width: 84, alignItems: 'center', marginBottom: 8, marginRight: 6 },
  deskLabel: { color: '#fff', fontFamily: ui, fontSize: 11, textAlign: 'center', marginTop: 3, textShadowColor: '#000', textShadowOffset: { width: 1, height: 1 }, textShadowRadius: 2 },
  deskLabelOn: { backgroundColor: '#0b4cb8', paddingHorizontal: 3 },
  sticky: { padding: 10, paddingTop: 14, shadowColor: '#000', shadowOpacity: 0.28, shadowRadius: 4, shadowOffset: { width: 2, height: 3 }, borderWidth: 1, borderColor: 'rgba(0,0,0,0.06)' },
  pin: { position: 'absolute', top: 4, alignSelf: 'center', width: 10, height: 10, borderRadius: 5, backgroundColor: '#c4372f', left: '46%' },
  stickyText: { fontFamily: comic, fontSize: 13, color: '#2a2418', lineHeight: 17 },
  marquee: { height: 22, backgroundColor: '#000', overflow: 'hidden', justifyContent: 'center' },
  marqueeText: { color: '#ffe14a', fontFamily: uiBold, fontSize: 13, width: 900 },
});
