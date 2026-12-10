import { Text, View } from 'react-native';
import Svg, { Circle, Path, Rect } from 'react-native-svg';
import { comic, uiBold } from '../ui/type';

const BLUE = '#003399';

/** Three people under a roof. A play on the old three-person network mark, reading as "our space". */
export function OurSpaceMark({ size = 28, color = '#fff' }: { size?: number; color?: string }) {
  return (
    <Svg width={size} height={size * 0.78} viewBox="0 0 64 50">
      <Path d="M6 24 L32 6 L58 24" fill="none" stroke={color} strokeWidth="5" strokeLinejoin="round" strokeLinecap="round" />
      <Circle cx="18" cy="28" r="5" fill={color} />
      <Rect x="13" y="34" width="10" height="12" rx="3" fill={color} />
      <Circle cx="32" cy="25" r="6" fill={color} />
      <Rect x="25" y="32" width="14" height="16" rx="3" fill={color} />
      <Circle cx="46" cy="28" r="5" fill={color} />
      <Rect x="41" y="34" width="10" height="12" rx="3" fill={color} />
    </Svg>
  );
}

export function OurSpaceWordmark({ onLight = false }: { onLight?: boolean }) {
  const ink = onLight ? BLUE : '#fff';
  const tag = onLight ? BLUE : '#ff9900';
  return (
    <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
      <OurSpaceMark size={36} color={ink} />
      <View>
        <Text style={{ color: ink, fontFamily: uiBold, fontSize: 22, letterSpacing: -0.5 }}>ourspace.com</Text>
        <Text style={{ color: tag, fontFamily: comic, fontSize: 13, marginTop: -2 }}>a place for us</Text>
      </View>
    </View>
  );
}
