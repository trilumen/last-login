import { StyleSheet, Text, View } from 'react-native';
import { Picture } from '@joist/media/Picture';
import type { Camera, Quirk, Shot } from '@game/content/types';
import { comic, monoBold } from '../ui/type';

export function PhotoLook({ shot, width = 210 }: { shot: Shot; width?: number }) {
  const quirks = shot.quirks ?? [];
  const stamp = quirks.includes('no-stamp') ? undefined : shot.stamp;
  return (
    <View style={{ width, transform: [{ rotate: quirks.includes('tilt') ? '-4deg' : '0deg' }] }}>
      <View style={[styles.frame, shot.camera === 'photobooth' && styles.booth, { aspectRatio: shot.camera === 'razr' ? 1 : 4 / 3 }]}>
        <Picture art={shot.art} fill />
        <Overlays camera={shot.camera} quirks={quirks} stamp={stamp} />
      </View>
      {shot.caption ? <Text style={styles.cap}>{shot.caption}</Text> : null}
    </View>
  );
}

function Overlays({ camera, quirks, stamp }: { camera: Camera; quirks: Quirk[]; stamp?: string }) {
  return (
    <View pointerEvents="none" style={StyleSheet.absoluteFill}>
      {camera === 'digicam' ? <Digicam /> : null}
      {camera === 'razr' ? <Razr /> : null}
      {camera === 'webcam' ? <Webcam /> : null}
      {camera === 'disposable-scan' ? <Disposable /> : null}
      {camera === 'photobooth' ? <View style={[StyleSheet.absoluteFill, { borderWidth: 8, borderColor: '#f4f1ea' }]} /> : null}
      {quirks.includes('motion-blur') ? <Motion /> : null}
      {quirks.includes('underexposed') ? <View style={[StyleSheet.absoluteFill, { backgroundColor: 'rgba(0,0,0,0.4)' }]} /> : null}
      {quirks.includes('missed-focus') ? <View style={[StyleSheet.absoluteFill, { backgroundColor: 'rgba(255,255,255,0.28)' }]} /> : null}
      {quirks.includes('thumb') ? <View style={styles.thumb} /> : null}
      {stamp ? <Text style={styles.stamp}>{stamp}</Text> : null}
    </View>
  );
}

function Digicam() {
  return (
    <>
      <View style={styles.flash} />
      <View style={styles.vignette} />
      <View style={[styles.eye, { left: '38%', top: '36%' }]} />
      <View style={[styles.eye, { left: '54%', top: '36%' }]} />
    </>
  );
}

function Razr() {
  return (
    <View style={StyleSheet.absoluteFill}>
      {Array.from({ length: 48 }, (_, i) => (
        <View
          key={i}
          style={{
            position: 'absolute',
            left: `${(i % 8) * 12.5}%`,
            top: `${Math.floor(i / 8) * 16.6}%`,
            width: '12.5%',
            height: '16.6%',
            backgroundColor: i % 3 === 0 ? 'rgba(80,40,20,0.22)' : 'rgba(20,40,80,0.14)',
          }}
        />
      ))}
    </View>
  );
}

function Webcam() {
  return (
    <>
      <View style={[StyleSheet.absoluteFill, { backgroundColor: 'rgba(120,40,160,0.28)' }]} />
      {Array.from({ length: 10 }, (_, i) => (
        <View key={i} style={{ position: 'absolute', left: 0, right: 0, top: `${i * 10}%`, height: 2, backgroundColor: 'rgba(0,0,0,0.25)' }} />
      ))}
    </>
  );
}

function Disposable() {
  return (
    <>
      <View style={[StyleSheet.absoluteFill, { backgroundColor: 'rgba(255,170,80,0.22)' }]} />
      <View style={[styles.dust, { left: '12%', top: '20%' }]} />
      <View style={[styles.dust, { left: '70%', top: '62%' }]} />
      <View style={[styles.dust, { left: '40%', top: '78%', backgroundColor: 'rgba(255,255,255,0.75)' }]} />
    </>
  );
}

function Motion() {
  return (
    <>
      <View style={[styles.streak, { top: '30%' }]} />
      <View style={[styles.streak, { top: '50%' }]} />
      <View style={[styles.streak, { top: '70%' }]} />
    </>
  );
}

const styles = StyleSheet.create({
  frame: { width: '100%', backgroundColor: '#222', overflow: 'hidden' },
  booth: { borderWidth: 6, borderColor: '#f7f4ee' },
  cap: { fontFamily: comic, color: '#222', fontSize: 11, marginTop: 4 },
  flash: { position: 'absolute', left: '15%', right: '15%', top: '8%', bottom: '30%', borderRadius: 80, backgroundColor: 'rgba(255,244,220,0.3)' },
  vignette: { ...StyleSheet.absoluteFill, borderWidth: 14, borderColor: 'rgba(0,0,0,0.45)' },
  eye: { position: 'absolute', width: 8, height: 8, borderRadius: 4, backgroundColor: 'rgba(210,0,0,0.85)' },
  thumb: { position: 'absolute', right: -4, bottom: -6, width: 40, height: 52, borderRadius: 18, backgroundColor: 'rgba(224,170,140,0.92)' },
  stamp: {
    position: 'absolute',
    right: 6,
    bottom: 6,
    color: '#FF9A3C',
    fontFamily: monoBold,
    fontSize: 11,
    letterSpacing: 1,
    textShadowColor: 'rgba(255,80,0,0.9)',
    textShadowRadius: 4,
  },
  dust: { position: 'absolute', width: 4, height: 4, borderRadius: 2, backgroundColor: 'rgba(40,20,0,0.55)' },
  streak: { position: 'absolute', left: 0, right: 0, height: 7, backgroundColor: 'rgba(255,255,255,0.28)' },
});
