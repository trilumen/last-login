import { useEffect, useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useClock } from '@joist/harbor/clock';
import { START_ISO } from '@game/content/costs';
import { freshlyDeleted } from '@game/content/schedule';
import { CLOCK_TEXTS } from '@game/content/world';
import { useRun } from '@game/state';
import { FoldProvider, TableHalves, useFold } from '../fold/Fold';
import { XpKeyboard } from '../input/keys';
import { PhoneApp } from '../apps/Local';
import { Stage } from '../os/Stage';
import { ui } from '../ui/type';

export type Posture = 'laptop' | 'open' | 'outer' | 'phone';

function query(name: string): string | null {
  if (typeof window === 'undefined') return null;
  return new URLSearchParams(window.location.search).get(name);
}

function initialPosture(): Posture {
  const q = query('posture');
  if (q === 'laptop' || q === 'open' || q === 'outer' || q === 'phone') return q;
  return 'open';
}

export function Shell() {
  return (
    <FoldProvider>
      <ShellBody />
    </FoldProvider>
  );
}

function ShellBody() {
  const fold = useFold();
  const insets = useSafeAreaInsets();
  const [posture, setPosture] = useState<Posture>(initialPosture);
  const [override, setOverride] = useState(query('posture') != null);
  const [hud, setHud] = useState(query('hud') !== '0');
  const elapsed = useRun((s) => s.elapsed);
  const noticed = useRun((s) => s.noticedDeletes);
  const fired = useRun((s) => s.firedEvents);
  const noticeDeletes = useRun((s) => s.noticeDeletes);
  const fireEvents = useRun((s) => s.fireEvents);
  const applyShot = useRun((s) => s.applyShot);
  const reset = useRun((s) => s.reset);

  useEffect(() => {
    let done = false;
    const boot = () => {
      if (done) return;
      done = true;
      const shot = query('shot');
      if (shot) {
        applyShot(shot);
        return;
      }
      const saved = useRun.getState().elapsed;
      const frozen = useRun.getState().frozen;
      useClock.getState().set(START_ISO, 0, frozen);
      if (saved) useClock.getState().advance(saved);
    };
    const persisted = useRun as typeof useRun & {
      persist?: { hasHydrated: () => boolean; onFinishHydration: (fn: () => void) => () => void };
    };
    if (!persisted.persist || persisted.persist.hasHydrated()) boot();
    const unsub = persisted.persist?.onFinishHydration?.(() => boot());
    const t = setTimeout(boot, 500);
    return () => {
      unsub?.();
      clearTimeout(t);
    };
  }, [applyShot]);

  useEffect(() => {
    noticeDeletes(freshlyDeleted(elapsed, noticed).map((p) => p.id));
    fireEvents(CLOCK_TEXTS.filter((e) => elapsed >= e.atMinute && !fired.includes(e.id)).map((e) => e.id));
  }, [elapsed, noticed, fired, noticeDeletes, fireEvents]);

  useEffect(() => {
    if (override) return;
    if (fold.posture === 'table') setPosture('laptop');
    else setPosture('open');
  }, [fold.posture, override]);

  const choose = (p: Posture) => {
    setOverride(true);
    setPosture(p);
  };

  const monitor = (
    <View style={{ flex: 1, paddingLeft: insets.left, paddingRight: posture === 'laptop' ? 0 : insets.right }}>
      <Stage />
    </View>
  );

  return (
    <View style={[styles.root, { paddingTop: insets.top }]}>
      {hud ? (
        <View style={styles.hud}>
          <Text style={styles.hudText}>preview</Text>
          {(['laptop', 'open', 'outer', 'phone'] as Posture[]).map((p) => (
            <Pressable key={p} onPress={() => choose(p)} style={[styles.hudBtn, posture === p && styles.hudOn]}>
              <Text style={styles.hudText}>{p}</Text>
            </Pressable>
          ))}
          <Pressable onPress={() => setHud(false)} style={styles.hudBtn}><Text style={styles.hudText}>hide</Text></Pressable>
          <Pressable onPress={reset} style={styles.hudBtn}><Text style={styles.hudText}>reset</Text></Pressable>
        </View>
      ) : null}
      {posture === 'outer' ? (
        <View style={{ flex: 1 }}>
          <PhoneApp />
        </View>
      ) : null}
      {posture === 'laptop' ? (
        fold.posture === 'table' ? (
          <TableHalves top={monitor} bottom={<XpKeyboard />} flat={monitor} />
        ) : (
          <View style={{ flex: 1 }}>
            <View style={{ flex: 1 }}>{monitor}</View>
            <View style={styles.hinge} />
            <View style={{ flex: 1 }}>
              <XpKeyboard />
            </View>
          </View>
        )
      ) : null}
      {posture === 'open' || posture === 'phone' ? monitor : null}
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: '#111' },
  hinge: { height: 10, backgroundColor: '#0a0a0a' },
  hud: { flexDirection: 'row', gap: 4, alignItems: 'center', paddingHorizontal: 6, paddingVertical: 3, backgroundColor: '#111' },
  hudBtn: { backgroundColor: '#333', paddingHorizontal: 6, paddingVertical: 2 },
  hudOn: { backgroundColor: '#0058E6' },
  hudText: { color: '#fff', fontFamily: ui, fontSize: 10 },
});
