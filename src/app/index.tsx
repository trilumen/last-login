import { Text, View } from 'react-native';

export default function Home() {
  return (
    <View style={{ flex: 1, backgroundColor: '#0A1020', alignItems: 'center', justifyContent: 'center' }}>
      <Text style={{ color: '#E8EEF8', fontSize: 28 }}>Last Login</Text>
    </View>
  );
}
