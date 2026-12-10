import { createContext, useContext, useRef, type ReactNode } from 'react';
import { Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import { mono, ui, xp } from '../ui/type';

interface FocusApi {
  insert: (s: string) => void;
  backspace: () => void;
  submit: () => void;
}

const Ctx = createContext<{ api: FocusApi | null; setApi: (api: FocusApi | null) => void }>({ api: null, setApi: () => {} });

export function TypingProvider({ children }: { children: ReactNode }) {
  const api = useRef<FocusApi | null>(null);
  return (
    <Ctx.Provider
      value={{
        get api() {
          return api.current;
        },
        setApi: (next) => {
          api.current = next;
        },
      }}
    >
      {children}
    </Ctx.Provider>
  );
}

export function useKeyboard(): FocusApi | null {
  return useContext(Ctx).api;
}

export function Field({
  value,
  onChange,
  onSubmit,
  placeholder,
  secure,
  light,
  grow,
}: {
  value: string;
  onChange: (v: string) => void;
  onSubmit?: () => void;
  placeholder?: string;
  secure?: boolean;
  light?: boolean;
  grow?: boolean;
}) {
  const { setApi } = useContext(Ctx);
  const ref = useRef(value);
  ref.current = value;
  return (
    <TextInput
      value={value}
      onChangeText={onChange}
      placeholder={placeholder}
      placeholderTextColor={light ? '#9bb' : '#888'}
      secureTextEntry={secure}
      autoCapitalize="none"
      autoCorrect={false}
      onSubmitEditing={onSubmit}
      onFocus={() =>
        setApi({
          insert: (s) => onChange(ref.current + s),
          backspace: () => onChange(ref.current.slice(0, -1)),
          submit: () => onSubmit?.(),
        })
      }
      style={[styles.field, light && styles.fieldLight, grow && { flexGrow: 1, flexShrink: 1, minWidth: 0, width: '100%' }]}
    />
  );
}

const ROWS = ['1234567890', 'qwertyuiop', 'asdfghjkl', 'zxcvbnm.'];

export function XpKeyboard() {
  const ctx = useContext(Ctx);
  const press = (k: string) => ctx.api?.insert(k);
  return (
    <View style={styles.board}>
      <View style={styles.palm}>
        <Text style={styles.brand}>PANES</Text>
        <Text style={styles.hint}>The trackpad does nothing. Touch the screen.</Text>
      </View>
      <View style={styles.keys}>
        {ROWS.map((row) => (
          <View key={row} style={styles.row}>
            {row.split('').map((k) => (
              <Pressable key={k} onPress={() => press(k)} style={styles.key}>
                <Text style={styles.keyText}>{k}</Text>
              </Pressable>
            ))}
          </View>
        ))}
        <View style={styles.row}>
          <Pressable onPress={() => ctx.api?.backspace()} style={[styles.key, styles.wide]}>
            <Text style={styles.keyText}>del</Text>
          </Pressable>
          <Pressable onPress={() => press(' ')} style={[styles.key, styles.space]}>
            <Text style={styles.keyText}>space</Text>
          </Pressable>
          <Pressable onPress={() => ctx.api?.submit()} style={[styles.key, styles.wide, styles.enter]}>
            <Text style={styles.keyText}>enter</Text>
          </Pressable>
        </View>
      </View>
      <View style={styles.pad} />
    </View>
  );
}

const styles = StyleSheet.create({
  field: {
    backgroundColor: '#fff',
    borderWidth: 2,
    borderColor: '#7a7a7a',
    borderTopColor: '#404040',
    borderLeftColor: '#404040',
    paddingHorizontal: 8,
    paddingVertical: 6,
    fontFamily: mono,
    fontSize: 14,
    color: '#111',
    minWidth: 160,
  },
  fieldLight: { backgroundColor: '#071426', borderColor: '#3a6ea5', color: '#e8f2ff' },
  board: { flex: 1, backgroundColor: '#2a2d31', padding: 8, gap: 6 },
  palm: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  brand: { fontFamily: ui, color: '#9aa', fontSize: 12, letterSpacing: 2 },
  hint: { fontFamily: ui, color: '#778', fontSize: 11 },
  keys: { gap: 4 },
  row: { flexDirection: 'row', justifyContent: 'center', gap: 4 },
  key: {
    minWidth: 28,
    paddingHorizontal: 6,
    paddingVertical: 8,
    backgroundColor: '#d9d9d9',
    borderRadius: 3,
    borderBottomWidth: 3,
    borderBottomColor: '#6a6a6a',
    alignItems: 'center',
  },
  keyText: { fontFamily: mono, fontSize: 13, color: '#111' },
  wide: { minWidth: 52 },
  space: { minWidth: 140 },
  enter: { backgroundColor: '#b7d3a8' },
  pad: { alignSelf: 'center', width: 120, height: 36, borderRadius: 18, backgroundColor: '#3a3e44', borderWidth: 1, borderColor: '#111' },
});
