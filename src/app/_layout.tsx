import { useEffect } from 'react';
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { View } from 'react-native';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import * as ScreenOrientation from 'expo-screen-orientation';
import { useJoistFonts } from '@joist/theme/fonts';
import { registerArt } from '@joist/media/Picture';
import { registerSounds } from '@joist/audio/sound';
import { ART } from '@game/art.generated';
import { AUDIO } from '@game/audio.generated';
import { setupLastLoginPurchases } from '@game/purchases';

registerArt(ART);
registerSounds(AUDIO);

export default function Layout() {
  const ready = useJoistFonts();
  useEffect(() => {
    ScreenOrientation.lockAsync(ScreenOrientation.OrientationLock.LANDSCAPE).catch(() => {});
    void setupLastLoginPurchases(process.env.EXPO_PUBLIC_REVENUECAT_IOS_KEY);
  }, []);
  if (!ready) return <View style={{ flex: 1, backgroundColor: '#0A1020' }} />;
  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <SafeAreaProvider>
        <StatusBar hidden />
        <Stack screenOptions={{ headerShown: false, contentStyle: { backgroundColor: '#0A1020' } }} />
      </SafeAreaProvider>
    </GestureHandlerRootView>
  );
}
