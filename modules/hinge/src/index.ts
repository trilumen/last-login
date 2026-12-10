import { Platform } from 'react-native';
import { requireNativeModule } from 'expo-modules-core';

export interface HingeSnapshot {
  available: boolean;
  angleDegrees: number;
  posture: 'laptop' | 'flat' | 'closed' | 'unknown';
  split: boolean;
  reservedTop: number;
  reservedBottom: number;
  source: 'device' | 'mock';
}

const MOCK: HingeSnapshot = {
  available: false,
  angleDegrees: 180,
  posture: 'unknown',
  split: false,
  reservedTop: 0,
  reservedBottom: 0,
  source: 'mock',
};

type NativeHinge = {
  getSnapshot: () => HingeSnapshot;
};

/** Reads the Duo hinge when the native module is in the build. Everywhere else, a mock. */
export function readHinge(): HingeSnapshot {
  if (Platform.OS !== 'ios') return MOCK;
  try {
    const native = requireNativeModule<NativeHinge>('Hinge');
    const snap = native.getSnapshot();
    return { ...MOCK, ...snap, source: snap.available ? 'device' : 'mock' };
  } catch {
    return MOCK;
  }
}
