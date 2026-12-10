import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { View } from 'react-native';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { useJoistFonts } from '@joist/theme/fonts';

export default function Layout() {
  const ready = useJoistFonts();
  if (!ready) return <View style={{ flex: 1, backgroundColor: '#0A1020' }} />;
  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <StatusBar hidden />
      <Stack screenOptions={{ headerShown: false, contentStyle: { backgroundColor: '#0A1020' } }} />
    </GestureHandlerRootView>
  );
}
