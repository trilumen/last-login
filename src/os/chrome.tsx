import { useEffect, useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import Svg, { Defs, Ellipse, LinearGradient, Path, Rect, Stop } from 'react-native-svg';
import { hasArt, Picture } from '@joist/media/Picture';
import { formatTime, useStoryTime } from '@joist/harbor/clock';
import { comic, ui, uiBold } from '../ui/type';
import { OurSpaceMark } from './OurSpaceMark';

const HILLS_KEY = 'll/wallpaper-hills';
const HERS_KEY = 'll/dani-desktop-wallpaper';

function herWallpaper(): boolean {
  if (typeof window === 'undefined') return false;
  return new URLSearchParams(window.location.search).get('wallpaper') === 'dani';
}

export function DesktopWallpaper() {
  if (herWallpaper() && hasArt(HERS_KEY)) return <Picture art={HERS_KEY} fill />;
  if (hasArt(HILLS_KEY)) return <Picture art={HILLS_KEY} fill fit="cover" />;
  if (hasArt(HERS_KEY)) return <Picture art={HERS_KEY} fill fit="cover" />;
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
      <Ellipse cx="760" cy="110" rx="120" ry="36" fill="#ffffff" opacity="0.9" />
      <Ellipse cx="860" cy="98" rx="70" ry="26" fill="#ffffff" opacity="0.75" />
      <Ellipse cx="1040" cy="140" rx="130" ry="40" fill="#ffffff" opacity="0.88" />
      <Ellipse cx="1160" cy="128" rx="80" ry="28" fill="#f4fbff" opacity="0.75" />
      <Ellipse cx="900" cy="190" rx="90" ry="24" fill="#ffffff" opacity="0.5" />
      <Path d="M0 470 C 180 390, 340 520, 560 450 C 780 380, 980 530, 1280 430 L 1280 800 L 0 800 Z" fill="url(#hill)" />
      <Path d="M0 560 C 220 500, 480 620, 760 540 C 980 480, 1140 600, 1280 540 L 1280 800 L 0 800 Z" fill="url(#hill2)" opacity="0.85" />
      <Ellipse cx="420" cy="610" rx="180" ry="28" fill="#1f4e18" opacity="0.18" />
    </Svg>
  );
}

export function LunaBar({ title, icon, onMin, onMax, onClose }: { title: string; icon?: string; onMin: () => void; onMax: () => void; onClose: () => void }) {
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
      {icon === 'ourspace' ? <OurSpaceMark size={16} color="#fff" /> : null}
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
        <Svg style={StyleSheet.absoluteFill} viewBox="0 0 120 32" preserveAspectRatio="none">
          <Defs>
            <LinearGradient id="stg" x1="0" y1="0" x2="0" y2="1">
              <Stop offset="0" stopColor="#e7ffd4" />
              <Stop offset="0.16" stopColor="#8ee06a" />
              <Stop offset="0.48" stopColor="#3caf45" />
              <Stop offset="0.52" stopColor="#2c9836" />
              <Stop offset="1" stopColor="#166426" />
            </LinearGradient>
          </Defs>
          <Rect width="120" height="32" rx="14" fill="url(#stg)" />
          <Rect x="8" y="1" width="104" height="8" rx="4" fill="#ffffff" opacity="0.35" />
        </Svg>
        <PanesFlag />
        <Text style={styles.startText}>start</Text>
      </Pressable>
      {children}
      <View style={{ flex: 1 }} />
      <View style={styles.tray}>
        <Svg style={StyleSheet.absoluteFill} viewBox="0 0 180 40" preserveAspectRatio="none">
          <Defs>
            <LinearGradient id="trayg" x1="0" y1="0" x2="0" y2="1">
              <Stop offset="0" stopColor="#d7ecff" />
              <Stop offset="0.12" stopColor="#7eb6f5" />
              <Stop offset="0.45" stopColor="#2f7fe0" />
              <Stop offset="1" stopColor="#0c4eae" />
            </LinearGradient>
          </Defs>
          <Rect width="180" height="40" fill="url(#trayg)" />
          <Rect x="0" y="0" width="180" height="1" fill="#ffffff" opacity="0.85" />
        </Svg>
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

export function StartMenu({
  onPick,
  onClose,
  onLogOff,
  onTurnOff,
}: {
  onPick: (id: string) => void;
  onClose: () => void;
  onLogOff: () => void;
  onTurnOff: () => void;
}) {
  const pinned = [
    ['voyager', 'Internet Voyager'],
    ['wavamp', 'Wavamp'],
    ['bim', 'BIM'],
    ['mail', 'Coldmail'],
    ['paint', 'Paint'],
    ['mines', 'Mines'],
  ] as const;
  const places = [
    ['docs', 'My Documents'],
    ['pics', 'My Pictures'],
    ['wavamp', 'My Music'],
    ['panel', 'Control Panel'],
    ['search', 'Search'],
    ['run', 'Run...'],
  ] as const;
  return (
    <View style={styles.menu}>
      <View style={styles.menuHead}>
        <Svg style={StyleSheet.absoluteFill} viewBox="0 0 420 58" preserveAspectRatio="none">
          <Defs>
            <LinearGradient id="smh" x1="0" y1="0" x2="0" y2="1">
              <Stop offset="0" stopColor="#2f8ef5" />
              <Stop offset="0.45" stopColor="#1668d6" />
              <Stop offset="1" stopColor="#0a4eae" />
            </LinearGradient>
          </Defs>
          <Rect width="420" height="58" fill="url(#smh)" />
        </Svg>
        <View style={styles.menuHeadRow}>
          <UserTile />
          <Text style={styles.menuUser}>dani</Text>
        </View>
      </View>
      <View style={styles.menuCols}>
        <View style={styles.menuLeft}>
          {pinned.map(([id, label]) => (
            <Pressable key={id} style={styles.menuRow} onPress={() => { onPick(id); onClose(); }}>
              <PixelIcon name={id} />
              <Text style={styles.menuLabel}>{label}</Text>
            </Pressable>
          ))}
          <View style={{ flex: 1 }} />
          <View style={styles.allPrograms}>
            <Text style={styles.allProgramsText}>All Programs</Text>
            <Text style={styles.allArrow}>▸</Text>
          </View>
        </View>
        <View style={styles.menuRight}>
          {places.map(([id, label]) => (
            <Pressable
              key={label}
              style={styles.menuRow}
              onPress={() => {
                if (id === 'docs' || id === 'pics' || id === 'wavamp') onPick(id);
                onClose();
              }}
            >
              <PixelIcon name={id} />
              <Text style={styles.menuLabelRight}>{label}</Text>
            </Pressable>
          ))}
        </View>
      </View>
      <View style={styles.menuFoot}>
        <Svg style={StyleSheet.absoluteFill} viewBox="0 0 420 42" preserveAspectRatio="none">
          <Defs>
            <LinearGradient id="smf" x1="0" y1="0" x2="0" y2="1">
              <Stop offset="0" stopColor="#3d93f0" />
              <Stop offset="1" stopColor="#0c4eae" />
            </LinearGradient>
          </Defs>
          <Rect width="420" height="42" fill="url(#smf)" />
        </Svg>
        <Pressable style={styles.footBtn} onPress={onLogOff}>
          <Text style={styles.footGlyph}>🔑</Text>
          <Text style={styles.footText}>Log Off</Text>
        </Pressable>
        <Pressable style={styles.footBtn} onPress={onTurnOff}>
          <Text style={styles.footGlyph}>⏻</Text>
          <Text style={styles.footText}>Turn Off Computer</Text>
        </Pressable>
      </View>
    </View>
  );
}

function UserTile() {
  return (
    <Svg width={42} height={42} viewBox="0 0 42 42">
      <Rect x="1" y="1" width="40" height="40" rx="3" fill="#d7e8ff" stroke="#ffffff" strokeWidth="2" />
      <Rect x="4" y="4" width="34" height="34" fill="#7eb6ef" />
      <Ellipse cx="21" cy="16" rx="7" ry="7" fill="#f3d2b0" />
      <Path d="M8 36 Q21 22 34 36" fill="#2458b5" />
      <Ellipse cx="21" cy="15" rx="6" ry="6" fill="#f6d7b8" />
      <Path d="M12 34 Q21 24 30 34" fill="#1d4e89" />
    </Svg>
  );
}

export function DeskIcon({ name, label, selected, onPress }: { name: string; label: string; selected: boolean; onPress: () => void }) {
  return (
    <Pressable onPress={onPress} style={styles.deskIcon}>
      <PixelIcon name={name} />
      <View style={styles.deskLabelWrap}>
        {selected ? null : (
          <Text style={[styles.deskLabel, styles.deskLabelBack]} numberOfLines={2}>{label}</Text>
        )}
        <Text style={[styles.deskLabel, selected && styles.deskLabelOn]} numberOfLines={2}>{label}</Text>
      </View>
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
      {name === 'panel' ? <PanelGlyph /> : null}
      {name === 'search' ? <SearchGlyph /> : null}
      {name === 'run' ? <RunGlyph /> : null}
    </Svg>
  );
}

function Shade() {
  return <Ellipse cx="16" cy="29" rx="11" ry="2.4" fill="#000" opacity="0.38" />;
}
function BrowserGlyph() {
  return (
    <>
      <Shade />
      <Rect x="3" y="3" width="26" height="22" rx="2" fill="#063a86" />
      <Rect x="3" y="3" width="26" height="10" rx="2" fill="#2f86e8" />
      <Rect x="5" y="8" width="22" height="15" fill="#e9f4ff" />
      <Rect x="5" y="8" width="22" height="5" fill="#b9dcff" />
      <Ellipse cx="16" cy="17" rx="6" ry="6" fill="#1f8f3a" />
      <Ellipse cx="16" cy="17" rx="6" ry="6" fill="#3ecf6e" />
      <Ellipse cx="14" cy="15" rx="2.2" ry="1.4" fill="#ffffff" opacity="0.8" />
      <Rect x="13" y="14" width="6" height="2" fill="#e9f4ff" />
      <Rect x="15" y="12" width="2" height="6" fill="#e9f4ff" />
    </>
  );
}
function AmpGlyph() {
  return (
    <>
      <Shade />
      <Rect x="3" y="6" width="26" height="18" rx="2" fill="#0e140c" />
      <Rect x="3" y="6" width="26" height="7" rx="2" fill="#3d4a34" />
      <Rect x="6" y="9" width="14" height="6" rx="1" fill="#071208" />
      <Rect x="7" y="11" width="8" height="2" fill="#b6ff4a" />
      <Ellipse cx="23" cy="16" rx="3.2" ry="3.2" fill="#8d98a4" />
      <Ellipse cx="23" cy="16" rx="1.4" ry="1.4" fill="#1c2430" />
      <Rect x="6" y="18" width="4" height="3" fill="#d5d8cc" />
      <Rect x="12" y="18" width="4" height="3" fill="#e8ebe0" />
    </>
  );
}
function ChatGlyph() {
  return (
    <>
      <Shade />
      <Rect x="4" y="5" width="22" height="15" rx="3" fill="#c48a12" />
      <Rect x="4" y="5" width="22" height="8" rx="3" fill="#ffd15a" />
      <Path d="M8 20 L8 16 H13 Z" fill="#f0b429" />
      <Rect x="8" y="9" width="12" height="2" fill="#3a2a08" />
      <Rect x="8" y="13" width="8" height="2" fill="#3a2a08" />
      <Rect x="6" y="6" width="10" height="2" fill="#fff" opacity="0.45" />
    </>
  );
}
function FolderGlyph({ tint }: { tint: string }) {
  const dark = tint === '#3d8ee8' ? '#1d5eab' : '#c48a12';
  return (
    <>
      <Shade />
      <Path d="M4 12 H28 V25 H4 Z" fill={dark} />
      <Path d="M4 11 H13 L15 8 H24 V12 H4 Z" fill={tint} />
      <Path d="M4 12 H28 V18 H4 Z" fill={tint} />
      <Rect x="6" y="13" width="14" height="3" fill="#fff" opacity="0.45" />
    </>
  );
}
function BinGlyph() {
  return (
    <>
      <Shade />
      <Rect x="8" y="5" width="16" height="3" rx="1" fill="#9aa8b8" />
      <Rect x="11" y="3" width="10" height="3" rx="1" fill="#c5d0dc" />
      <Path d="M8 9 H24 L22 26 H10 Z" fill="#9aa8b8" />
      <Path d="M9 9 H23 L21.5 16 H10.5 Z" fill="#e7eef5" />
      <Path d="M10 16 H22 L21 26 H11 Z" fill="#d5dee8" />
      <Rect x="13" y="12" width="2" height="10" fill="#7d8b9c" />
      <Rect x="17" y="12" width="2" height="10" fill="#7d8b9c" />
    </>
  );
}
function MailGlyph() {
  return (
    <>
      <Shade />
      <Rect x="3" y="8" width="26" height="16" rx="1" fill="#c4621a" />
      <Rect x="3" y="8" width="26" height="8" fill="#ffb15a" />
      <Path d="M3 8 L16 18 L29 8" fill="#ffe1b8" />
      <Path d="M3 24 L13 15" stroke="#c4621a" strokeWidth="2" />
      <Path d="M29 24 L19 15" stroke="#c4621a" strokeWidth="2" />
      <Rect x="6" y="9" width="8" height="2" fill="#fff" opacity="0.55" />
    </>
  );
}
function PaintGlyph() {
  return (
    <>
      <Shade />
      <Rect x="4" y="5" width="16" height="14" fill="#d0d5de" />
      <Rect x="5" y="6" width="14" height="12" fill="#f7f9fc" />
      <Path d="M7 16 L12 8 L17 16 Z" fill="#e23b6a" />
      <Rect x="7" y="16" width="10" height="2" fill="#3d8eef" />
      <Rect x="20" y="14" width="7" height="11" rx="1" fill="#2a2a2a" />
      <Rect x="19" y="10" width="9" height="5" rx="1" fill="#3caf45" />
      <Rect x="21" y="11" width="5" height="2" fill="#d8ffc8" />
    </>
  );
}
function MineGlyph() {
  return (
    <>
      <Shade />
      <Rect x="5" y="4" width="22" height="22" fill="#8b93a0" />
      <Rect x="6" y="5" width="20" height="10" fill="#e6ebf2" />
      <Rect x="6" y="15" width="20" height="10" fill="#c5ccd6" />
      <Rect x="15" y="5" width="2" height="20" fill="#9aa3b0" />
      <Rect x="6" y="14" width="20" height="2" fill="#9aa3b0" />
      <Ellipse cx="20" cy="19" rx="3" ry="3" fill="#111" />
      <Rect x="19" y="14" width="2" height="10" fill="#111" />
      <Rect x="16" y="18" width="8" height="2" fill="#111" />
    </>
  );
}
function PhoneGlyph() {
  return (
    <>
      <Shade />
      <Rect x="10" y="2" width="12" height="25" rx="2" fill="#1a1a1a" />
      <Rect x="11" y="2" width="10" height="6" fill="#4a4a4a" />
      <Rect x="12" y="7" width="8" height="14" fill="#3d8eef" />
      <Rect x="13" y="8" width="4" height="3" fill="#fff" opacity="0.45" />
      <Rect x="14" y="23" width="4" height="2" rx="1" fill="#c8c8c8" />
    </>
  );
}
function PanelGlyph() {
  return (
    <>
      <Shade />
      <Rect x="5" y="5" width="10" height="10" fill="#3d8eef" />
      <Rect x="17" y="5" width="10" height="10" fill="#3caf45" />
      <Rect x="5" y="17" width="10" height="8" fill="#f0b429" />
      <Rect x="17" y="17" width="10" height="8" fill="#e24b3a" />
      <Rect x="6" y="6" width="8" height="3" fill="#fff" opacity="0.4" />
    </>
  );
}
function SearchGlyph() {
  return (
    <>
      <Shade />
      <Ellipse cx="13" cy="13" rx="7" ry="7" fill="#e8f2ff" stroke="#1d4e89" strokeWidth="2" />
      <Ellipse cx="12" cy="11" rx="3" ry="2" fill="#fff" opacity="0.7" />
      <Path d="M18 18 L25 25" stroke="#c48a12" strokeWidth="3" />
    </>
  );
}
function RunGlyph() {
  return (
    <>
      <Shade />
      <Rect x="4" y="8" width="24" height="14" rx="1" fill="#1a1a1a" />
      <Rect x="6" y="10" width="20" height="8" fill="#0c2a12" />
      <Rect x="7" y="12" width="6" height="2" fill="#b6ff4a" />
      <Rect x="8" y="23" width="16" height="2" fill="#8d98a4" />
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
  start: { width: 92, height: 30, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 5, borderRadius: 16, overflow: 'hidden', borderWidth: 1, borderColor: '#eaffd8', marginRight: 6 },
  startOn: { borderColor: '#083018' },
  startText: { color: '#fff', fontFamily: uiBold, fontSize: 16, fontStyle: 'italic', transform: [{ skewX: '-10deg' }], textShadowColor: '#0c3d14', textShadowOffset: { width: 1, height: 1 }, textShadowRadius: 0 },
  tray: { flexDirection: 'row', alignItems: 'center', gap: 6, paddingHorizontal: 8, height: 40, overflow: 'hidden', borderLeftWidth: 2, borderLeftColor: '#08366e' },
  clock: { color: '#fff', fontFamily: uiBold, fontSize: 11, textAlign: 'right', textShadowColor: '#08366e', textShadowOffset: { width: 1, height: 1 }, textShadowRadius: 0 },
  trayNote: { color: '#f4fbff', fontFamily: ui, fontSize: 9, maxWidth: 150, textAlign: 'right' },
  menu: { position: 'absolute', left: 2, bottom: 42, width: 430, backgroundColor: '#fff', borderWidth: 2, borderColor: '#0b4cb8', zIndex: 8, shadowColor: '#000', shadowOpacity: 0.4, shadowRadius: 10, shadowOffset: { width: 3, height: 4 } },
  menuHead: { height: 58, overflow: 'hidden', justifyContent: 'center' },
  menuHeadRow: { flexDirection: 'row', alignItems: 'center', gap: 10, paddingHorizontal: 10, zIndex: 2 },
  menuUser: { color: '#fff', fontFamily: uiBold, fontSize: 18, textShadowColor: 'rgba(0,20,60,0.45)', textShadowOffset: { width: 1, height: 1 }, textShadowRadius: 0 },
  menuCols: { flexDirection: 'row', minHeight: 280 },
  menuLeft: { flex: 1.15, backgroundColor: '#fff', paddingTop: 4, paddingBottom: 0 },
  menuRight: { flex: 1, backgroundColor: '#d6e8fb', borderLeftWidth: 1, borderLeftColor: '#b7d4f5', paddingTop: 4 },
  menuRow: { flexDirection: 'row', alignItems: 'center', gap: 8, paddingHorizontal: 8, paddingVertical: 4 },
  menuLabel: { fontFamily: ui, fontSize: 13, color: '#123' },
  menuLabelRight: { fontFamily: uiBold, fontSize: 13, color: '#123' },
  allPrograms: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', backgroundColor: '#f3f3f3', borderTopWidth: 1, borderTopColor: '#d0d0d0', paddingHorizontal: 10, paddingVertical: 8 },
  allProgramsText: { fontFamily: uiBold, fontSize: 13, color: '#123' },
  allArrow: { color: '#1d6b28', fontSize: 16, fontFamily: uiBold },
  menuFoot: { height: 42, flexDirection: 'row', alignItems: 'center', justifyContent: 'flex-end', gap: 16, paddingHorizontal: 12, overflow: 'hidden' },
  footBtn: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  footGlyph: { color: '#fff', fontSize: 14 },
  footText: { color: '#fff', fontFamily: uiBold, fontSize: 13, textShadowColor: '#08366e', textShadowOffset: { width: 1, height: 1 }, textShadowRadius: 0 },
  deskIcon: { width: 96, height: 74, alignItems: 'center', justifyContent: 'flex-start' },
  deskLabelWrap: { width: 90, minHeight: 28, marginTop: 2, alignItems: 'center', justifyContent: 'flex-start' },
  deskLabel: { color: '#fff', fontFamily: ui, fontSize: 11, lineHeight: 13, textAlign: 'center', width: 90 },
  deskLabelBack: { position: 'absolute', top: 1, left: 1, color: '#000', pointerEvents: 'none' },
  deskLabelOn: { backgroundColor: '#0b4cb8', color: '#fff' },
  sticky: { padding: 10, paddingTop: 14, shadowColor: '#000', shadowOpacity: 0.28, shadowRadius: 4, shadowOffset: { width: 2, height: 3 }, borderWidth: 1, borderColor: 'rgba(0,0,0,0.06)' },
  pin: { position: 'absolute', top: 4, alignSelf: 'center', width: 10, height: 10, borderRadius: 5, backgroundColor: '#c4372f', left: '46%' },
  stickyText: { fontFamily: comic, fontSize: 13, color: '#2a2418', lineHeight: 17 },
  marquee: { height: 22, backgroundColor: '#000', overflow: 'hidden', justifyContent: 'center' },
  marqueeText: { color: '#ffe14a', fontFamily: uiBold, fontSize: 13, width: 900 },
});
