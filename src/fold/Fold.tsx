// The iPhone Duo's fold, same approach as Sully (trilumen/permitlogic-ai):
// components/Fold.tsx plus modules/fold/ios/FoldModule.swift.
// Wrap the app in <FoldProvider>; any screen can ask useFold() how the phone is held:
//   flat   open flat, closed, or any other phone
//   table  partly folded and standing up like a laptop: the crease runs across
//   book   partly folded and held like a book: the crease runs down the middle
// The native side reads the fold region iOS 27.1 reports. In the web preview, add ?fold=table or
// ?fold=book to the address.
import { createContext, useContext, useEffect, useMemo, useRef, useState, type ComponentType, type ReactNode } from 'react';
import { Platform, View, useWindowDimensions, type ViewProps } from 'react-native';
import { requireNativeView } from 'expo';

export type Posture = 'flat' | 'table' | 'book';
export interface Fold {
  posture: Posture;
  /** the crease, in window points (zero size when flat) */
  crease: { x: number; y: number; width: number; height: number };
}
const FLAT: Fold = { posture: 'flat', crease: { x: 0, y: 0, width: 0, height: 0 } };

type NativeEvent = { nativeEvent: { active: number; x?: number; y?: number; width?: number; height?: number } };
let NativeFold: ComponentType<ViewProps & { onFold?: (e: NativeEvent) => void }> | null = null;
if (Platform.OS === 'ios') {
  try {
    NativeFold = requireNativeView('Fold');
  } catch {
    NativeFold = null;
  }
}

const Ctx = createContext<Fold>(FLAT);

function simulated(): Posture | null {
  if (Platform.OS !== 'web') return null;
  try {
    const v = new URLSearchParams(globalThis.location?.search ?? '').get('fold');
    return v === 'table' || v === 'book' ? v : null;
  } catch {
    return null;
  }
}

export function FoldProvider({ children }: { children: ReactNode }) {
  const [fold, setFold] = useState<Fold>(FLAT);
  const { width, height } = useWindowDimensions();
  const sim = useMemo(simulated, []);

  const value = useMemo<Fold>(() => {
    if (!sim) return fold;
    return sim === 'table'
      ? { posture: 'table', crease: { x: 0, y: Math.round(height / 2 - 20), width, height: 40 } }
      : { posture: 'book', crease: { x: Math.round(width / 2 - 20), y: 0, width: 40, height } };
  }, [sim, fold, width, height]);

  if (!NativeFold) return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
  return (
    <NativeFold
      style={{ flex: 1 }}
      onFold={({ nativeEvent: e }) => {
        if (!e.active || !e.width || !e.height) {
          setFold(FLAT);
          return;
        }
        const crease = { x: e.x ?? 0, y: e.y ?? 0, width: e.width, height: e.height };
        setFold({ posture: crease.width > crease.height ? 'table' : 'book', crease });
      }}
    >
      <Ctx.Provider value={value}>{children}</Ctx.Provider>
    </NativeFold>
  );
}

export const useFold = () => useContext(Ctx);

/** Top half above the crease, bottom half below it. When the phone is not standing up, shows `flat`. */
export function TableHalves({ top, bottom, flat, gap = 0 }: { top: ReactNode; bottom: ReactNode; flat: ReactNode; gap?: number }) {
  const { posture, crease } = useFold();
  const ref = useRef<{ measureInWindow?: (cb: (x: number, y: number, w: number, h: number) => void) => void } | null>(null);
  const [box, setBox] = useState<{ y: number; h: number } | null>(null);
  const measure = () =>
    ref.current?.measureInWindow?.((_x: number, y: number, _w: number, h: number) => setBox((b) => (b && b.y === y && b.h === h ? b : { y, h })));
  useEffect(() => {
    if (posture === 'table') requestAnimationFrame(measure);
  }, [posture, crease.y]);

  if (posture !== 'table') return <>{flat}</>;
  const topH = box ? Math.max(0, crease.y - box.y - gap) : 0;
  const foldH = crease.height + gap * 2;
  return (
    <View ref={ref as never} onLayout={measure} style={{ flex: 1 }}>
      {box ? (
        <>
          <View style={{ height: topH, overflow: 'hidden' }}>{top}</View>
          <View style={{ height: foldH }} accessibilityElementsHidden importantForAccessibility="no-hide-descendants" />
          <View style={{ flex: 1, overflow: 'hidden' }}>{bottom}</View>
        </>
      ) : null}
    </View>
  );
}
