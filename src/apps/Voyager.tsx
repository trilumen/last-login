import { useEffect, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { Gesture, GestureDetector } from 'react-native-gesture-handler';
import { runOnJS } from 'react-native-reanimated';
import { PROFILES } from '@game/content/profiles';
import { browserHistory, PAST_SEARCHES } from '@game/content/world';
import { useRun } from '@game/state';
import { OurSpace } from './OurSpace';
import { MailView } from './Local';
import { EpiloguePage, Evidence, LemonWire, LiveDiary, PicBucket, YearBook } from './Web2006';
import { Field } from '../input/keys';
import { ui, uiBold, xp } from '../ui/type';
import { OurSpaceMark } from '../os/OurSpaceMark';

function parse(raw: string): { host: string; path: string } {
  const s = raw.trim().replace(/^https?:\/\//, '').replace(/^www\./, '');
  const [before] = s.split('?');
  const slash = before.indexOf('/');
  const host = (slash < 0 ? before : before.slice(0, slash)).toLowerCase();
  const path = slash < 0 ? '/' : before.slice(slash) || '/';
  return { host, path };
}

export function Voyager() {
  const url = useRun((s) => s.voyagerUrl);
  const go = useRun((s) => s.go);
  const discover = useRun((s) => s.discover);
  const spend = useRun((s) => s.spend);
  const [draft, setDraft] = useState(url);
  useEffect(() => setDraft(url), [url]);
  const [zoom, setZoom] = useState(1);
  const [back, setBack] = useState<string[]>([]);
  const { host, path } = parse(url);

  const visit = (next: string) => {
    setBack((b) => [...b, url]);
    setDraft(next);
    go(next);
  };

  const applyZoom = (scale: number) => setZoom((z) => Math.min(2.2, Math.max(0.85, +(z * scale).toFixed(2))));
  const pinch = Gesture.Pinch().onEnd((e) => {
    runOnJS(applyZoom)(e.scale);
  });

  return (
    <View style={{ flex: 1, backgroundColor: '#d6d3c8' }}>
      <View style={styles.menu}>
        {['File', 'Edit', 'View', 'Favorites', 'Tools', 'Help'].map((m) => (
          <Text key={m} style={styles.menuItem}>{m}</Text>
        ))}
      </View>
      <View style={styles.nav}>
        <ToolIcon label="Back" glyph="◀" onPress={() => {
          const prev = back[back.length - 1];
          if (!prev) return;
          setBack((b) => b.slice(0, -1));
          setDraft(prev);
          go(prev);
        }} />
        <ToolIcon label="Forward" glyph="▶" onPress={() => undefined} />
        <ToolIcon label="Stop" glyph="✕" onPress={() => undefined} />
        <ToolIcon label="Refresh" glyph="↻" onPress={() => go(url)} />
        <ToolIcon label="Home" glyph="⌂" onPress={() => visit('http://www.ourspace.com/')} />
        <View style={[styles.address, { minWidth: 0 }]}>
          <Text style={styles.addressTag}>Address</Text>
          {host.includes('ourspace') ? <OurSpaceMark size={16} color="#003399" /> : null}
          <Field grow value={draft} onChange={setDraft} onSubmit={() => visit(draft.includes('://') ? draft : `http://${draft}`)} />
        </View>
        <ToolIcon label="Go" glyph="→" onPress={() => visit(draft.includes('://') ? draft : `http://${draft}`)} />
      </View>
      <View style={styles.favs}>
        <Fav title="OurSpace" mark onPress={() => visit('http://www.ourspace.com/')} />
        <Fav title="History" onPress={() => { discover('saw-history'); visit('http://voyager.home/history'); }} />
        <Fav title="Searchly" onPress={() => visit('http://www.searchly.com/')} />
        <Fav title="Coldmail" onPress={() => visit('http://www.coldmail.com/')} />
        <Fav title="PicBucket" onPress={() => visit('http://www.picbucket.com/')} />
        <Fav title="LiveDiary" onPress={() => visit('http://www.livediary.com/')} />
        <Fav title="Yearbook" onPress={() => visit('http://www.theyearbook.com/')} />
        <Text style={styles.zoomLabel}>{Math.round(zoom * 100)}%</Text>
        <Tiny label="-" onPress={() => setZoom((z) => Math.max(0.85, z - 0.15))} />
        <Tiny label="+" onPress={() => setZoom((z) => Math.min(2.2, z + 0.15))} />
      </View>
      <GestureDetector gesture={pinch}>
        <ScrollView style={{ flex: 1, backgroundColor: '#fff' }} contentContainerStyle={{ paddingVertical: 8 }}>
          <View style={{ width: 800 * zoom, alignSelf: 'center' }}>
            {host.includes('ourspace') ? <OurSpace urlPath={path} onNav={(p) => visit(`http://www.ourspace.com${p}`)} /> : null}
            {host.includes('searchly') ? <Searchly onOpen={visit} onSearch={(q) => { spend('search'); visit(`http://www.searchly.com/search?q=${encodeURIComponent(q)}`); }} query={url.split('q=')[1] ?? ''} /> : null}
            {host.includes('coldmail') && path.includes('compose') ? <Evidence /> : null}
            {host.includes('coldmail') && !path.includes('compose') ? <MailView onCompose={() => visit('http://www.coldmail.com/compose')} /> : null}
            {host.includes('picbucket') ? <PicBucket onNav={visit} /> : null}
            {host.includes('livediary') ? <LiveDiary /> : null}
            {host.includes('theyearbook') || host.includes('yearbook') ? <YearBook /> : null}
            {host.includes('lemonwire') ? <LemonWire /> : null}
            {host.includes('voyager.home') && path.includes('epilogue') ? <EpiloguePage /> : null}
            {host.includes('voyager.home') && !path.includes('epilogue') ? <History /> : null}
            {!['ourspace', 'searchly', 'coldmail', 'picbucket', 'livediary', 'yearbook', 'lemonwire', 'voyager.home'].some((h) => host.includes(h)) ? (
              <View style={{ padding: 16 }}>
                <Text style={styles.missing}>The page cannot be displayed</Text>
                <Text style={{ fontFamily: ui }}>{url}</Text>
              </View>
            ) : null}
          </View>
        </ScrollView>
      </GestureDetector>
      <View style={styles.status}>
        <Text style={styles.statusText}>Done · Internet Voyager · pinch or + to zoom the 2006 page</Text>
      </View>
    </View>
  );
}

const SITES = [
  { q: 'picbucket', title: 'PicBucket — danirawrrr', url: 'http://www.picbucket.com/' },
  { q: 'livediary', title: 'LiveDiary — paper_lanterns', url: 'http://www.livediary.com/' },
  { q: 'theyearbook', title: 'TheYearbook — Owen Mercer', url: 'http://www.theyearbook.com/' },
  { q: 'yearbook', title: 'TheYearbook — Owen Mercer', url: 'http://www.theyearbook.com/' },
  { q: 'lemonwire', title: 'LemonWire — warped_tour_2006_live.avi', url: 'http://www.lemonwire.com/share/warped' },
  { q: 'greyhound', title: 'Searchly cache: greyhound columbus', url: 'http://www.ourspace.com/thelamplighteffect' },
  { q: 'porchlight', title: 'THE LAMPLIGHT EFFECT', url: 'http://www.ourspace.com/thelamplighteffect' },
  { q: 'jo rex', title: 'TheYearbook — Jo Rex', url: 'http://www.theyearbook.com/' },
];

function Searchly({ onSearch, onOpen, query }: { onSearch: (q: string) => void; onOpen: (url: string) => void; query: string }) {
  const [q, setQ] = useState(decodeURIComponent(query));
  const qtext = decodeURIComponent(query).replace(/\+/g, ' ').toLowerCase();
  const hits = qtext ? PROFILES.filter((p) => `${p.display} ${p.about} ${p.headline} ${p.id}`.toLowerCase().includes(qtext)) : [];
  const sites = qtext ? SITES.filter((s) => qtext.includes(s.q) || s.q.includes(qtext) || s.title.toLowerCase().includes(qtext)) : [];
  return (
    <View style={{ padding: 16, gap: 8, backgroundColor: '#fff' }}>
      <Text style={{ fontFamily: uiBold, fontSize: 28, color: '#1a73b8' }}>Searchly</Text>
      <Field value={q} onChange={setQ} onSubmit={() => onSearch(q)} placeholder="search the 2006 web" />
      <Pressable onPress={() => onSearch(q)} style={styles.go}><Text style={{ color: '#fff', fontFamily: uiBold }}>Search</Text></Pressable>
      <Text style={{ fontFamily: uiBold }}>Her past searches, still in the box:</Text>
      {PAST_SEARCHES.map((s) => (
        <Pressable key={s} onPress={() => onSearch(s)}><Text style={styles.link}>{s}</Text></Pressable>
      ))}
      {sites.map((s) => (
        <Pressable key={s.url + s.q} onPress={() => onOpen(s.url)}><Text style={styles.link}>{s.title}</Text></Pressable>
      ))}
      {hits.map((p) => (
        <Pressable key={p.id} onPress={() => onOpen(`http://www.ourspace.com/${p.id}`)}><Text style={styles.link}>{p.display}</Text></Pressable>
      ))}
    </View>
  );
}

function History() {
  return (
    <View style={{ padding: 12, backgroundColor: '#fff' }}>
      <Text style={{ fontFamily: uiBold, fontSize: 18 }}>History</Text>
      {browserHistory().map((row) => (
        <Text key={row.when + row.url} style={{ fontFamily: ui, fontSize: 12, paddingVertical: 2 }}>
          {row.when}  {row.title}  {row.url}
        </Text>
      ))}
    </View>
  );
}

function ToolIcon({ label, glyph, onPress }: { label: string; glyph: string; onPress: () => void }) {
  return (
    <Pressable onPress={onPress} style={styles.tool}>
      <Text style={styles.toolGlyph}>{glyph}</Text>
      <Text style={styles.toolLabel}>{label}</Text>
    </Pressable>
  );
}

function Tiny({ label, onPress }: { label: string; onPress: () => void }) {
  return (
    <Pressable onPress={onPress} style={styles.tiny}>
      <Text style={{ fontFamily: ui, fontSize: 12 }}>{label}</Text>
    </Pressable>
  );
}

function Fav({ title, onPress, mark }: { title: string; onPress: () => void; mark?: boolean }) {
  return (
    <Pressable onPress={onPress} style={[styles.fav, { flexDirection: 'row', alignItems: 'center', gap: 4 }]}>
      {mark ? <OurSpaceMark size={14} color="#003399" /> : null}
      <Text style={{ fontFamily: ui, fontSize: 12, color: xp.text }}>{title}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  menu: { flexDirection: 'row', gap: 10, paddingHorizontal: 8, paddingVertical: 2, backgroundColor: xp.window },
  menuItem: { fontFamily: ui, fontSize: 12 },
  nav: { flexDirection: 'row', gap: 2, alignItems: 'center', padding: 4, backgroundColor: '#ece9d8', borderBottomWidth: 1, borderBottomColor: '#fff', borderTopWidth: 1, borderTopColor: '#aca899' },
  tool: { width: 46, alignItems: 'center', paddingVertical: 2 },
  toolGlyph: { fontSize: 14, color: '#1a4f9c' },
  toolLabel: { fontFamily: ui, fontSize: 9, color: '#222' },
  address: { flex: 1, flexDirection: 'row', alignItems: 'center', gap: 4 },
  addressTag: { fontFamily: ui, fontSize: 11, color: '#333' },
  favs: { flexDirection: 'row', gap: 6, alignItems: 'center', paddingHorizontal: 6, paddingVertical: 3, backgroundColor: '#efece2', flexWrap: 'wrap' },
  fav: { backgroundColor: '#fff', borderWidth: 1, borderColor: '#bbb', paddingHorizontal: 6, paddingVertical: 2 },
  tiny: { backgroundColor: '#e4e1d6', borderWidth: 1, borderColor: '#888', paddingHorizontal: 6, paddingVertical: 4 },
  zoomLabel: { fontFamily: ui, fontSize: 11, marginLeft: 8 },
  status: { backgroundColor: xp.window, paddingHorizontal: 8, paddingVertical: 2 },
  statusText: { fontFamily: ui, fontSize: 11 },
  go: { backgroundColor: '#1a73b8', alignSelf: 'flex-start', paddingHorizontal: 10, paddingVertical: 6 },
  link: { color: '#0645ad', fontFamily: ui, textDecorationLine: 'underline' },
  missing: { fontFamily: uiBold, fontSize: 18 },
});
