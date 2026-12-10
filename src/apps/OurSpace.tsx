import { useEffect, useState, type ReactNode } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { profileById, PROFILES } from '@game/content/profiles';
import { isDeleted } from '@game/content/schedule';
import { shutdownLine } from '@game/content/costs';
import { checkSpace } from '@game/content/puzzles';
import { useRun } from '@game/state';
import { PhotoLook } from '../photo/PhotoLook';
import { Field } from '../input/keys';
import { comic, impact, monoBold, serif, ui, uiBold } from '../ui/type';
import { Marquee } from '../os/chrome';

const GLITTER = ['#ff3ea5', '#7af0ff', '#ffe14a', '#b6ff4a', '#ff7a18', '#ffffff'];

export function OurSpace({ urlPath, onNav }: { urlPath: string; onNav: (path: string) => void }) {
  const elapsed = useRun((s) => s.elapsed);
  const frozen = useRun((s) => s.frozen);
  const spaceIn = useRun((s) => s.spaceIn);
  const id = urlPath.replace(/^\//, '').split('/')[0];
  if (!id) return <Home onNav={onNav} elapsed={elapsed} frozen={frozen} />;
  if (id === 'browse') return <Browse elapsed={elapsed} onNav={onNav} />;
  if (id === 'login') return <Login onNav={onNav} />;
  const profile = profileById(id);
  if (!profile) return <Missing name={id} />;
  if (isDeleted(profile, elapsed)) return <Gone name={profile.display} />;
  const full = profile.id === 'danirawrrr' ? spaceIn : true;
  return <ProfilePage profileId={profile.id} full={full} onNav={onNav} />;
}

function Banner() {
  const elapsed = useRun((s) => s.elapsed);
  const frozen = useRun((s) => s.frozen);
  return (
    <View style={styles.banner}>
      <Text style={styles.bannerText}>{shutdownLine(elapsed, frozen)}. Logging in will not save a flagged account.</Text>
    </View>
  );
}

function Home({ onNav, elapsed, frozen }: { onNav: (path: string) => void; elapsed: number; frozen: boolean }) {
  return (
    <ScrollView style={{ backgroundColor: '#c5d5ef' }} contentContainerStyle={styles.page}>
      <Banner />
<View style={styles.siteHead}><Text style={styles.logo}>OurSpace</Text><Text style={styles.tag}>a place for friends</Text></View>
        <Marquee text="★ welcome to ourspace ★ dani is online ★ rawr means i love you in dinosaur ★ thx for the add ★ pc4pc ★ layouts for trade ★ " />
      <View style={styles.loginCard}>
        <Text style={styles.cardTitle}>Member login</Text>
        <Text style={styles.small}>Email remembered on this computer: dani_rawrxo@coldmail.com</Text>
        <Text style={styles.bezel}>os pw = fave song (1 word) + his bday</Text>
        <Text style={styles.small}>The note is stuck to the monitor. It is not part of the website. Owen can still read it.</Text>
        <Pressable onPress={() => onNav('/login')} style={styles.btn}>
          <Text style={styles.btnText}>Log in as dani</Text>
        </Pressable>
        <Pressable onPress={() => onNav('/danirawrrr')}>
          <Text style={styles.link}>view dani's public profile</Text>
        </Pressable>
      </View>
      <Text style={styles.cardTitle}>Wren Lake High</Text>
      <Text style={styles.small}>{shutdownLine(elapsed, frozen)}</Text>
      <Browse elapsed={elapsed} onNav={onNav} bare />
    </ScrollView>
  );
}

function Browse({ elapsed, onNav, bare }: { elapsed: number; onNav: (path: string) => void; bare?: boolean }) {
  const body = (
    <View style={styles.grid}>
      {PROFILES.map((p) => {
        const gone = isDeleted(p, elapsed);
        return (
          <Pressable key={p.id} onPress={() => onNav(`/${p.id}`)} style={[styles.person, { borderColor: p.layout.accent }]}>
            <Text style={[styles.personName, gone && styles.struck]}>{p.display}</Text>
            <Text style={styles.small}>{gone ? 'This profile is no longer available' : p.headline}</Text>
          </Pressable>
        );
      })}
    </View>
  );
  if (bare) return body;
  return (
    <ScrollView style={{ backgroundColor: '#c5d5ef' }} contentContainerStyle={styles.page}>
      <Banner />
      <Text style={styles.cardTitle}>Browse: Wren Lake</Text>
      {body}
    </ScrollView>
  );
}

function ProfilePage({ profileId, full, onNav }: { profileId: string; full: boolean; onNav: (path: string) => void }) {
  const profile = profileById(profileId)!;
  const discover = useRun((s) => s.discover);
  const playSong = useRun((s) => s.playSong);
  const spaceIn = useRun((s) => s.spaceIn);
  const sawRex = useRun((s) => s.discoveries.includes('saw-lil-rex'));
  useEffect(() => {
    if (profile.id !== 'danirawrrr' || !full) return;
    discover('saw-layout');
    discover('saw-song-dead');
    discover('saw-top8');
    discover('saw-music');
  }, [profile.id, full, discover]);
  useEffect(() => {
    if (profile.id === 'lilrexrawr') discover('saw-lil-rex');
    if (profile.id === 'danirawrrr' && !full) discover('saw-music');
  }, [profile.id, full, discover]);

  const L = profile.layout;
  return (
    <ScrollView style={{ backgroundColor: L.tile }} contentContainerStyle={{ padding: 10 }}>
      <Banner />
      <View style={styles.siteHead}><Text style={styles.logoSmall}>OurSpace</Text></View>
      <Marquee text={`★ ${profile.display} ★ ${profile.headline} ★ thx for the add ★ pc4pc ★ `} />
      <View style={[styles.profile, { backgroundColor: L.bg, borderColor: L.accent }]}>
        <Text style={[styles.display, { color: L.accent, fontFamily: impact }]}>{profile.display}</Text>
        {L.glitter ? <Glitter text={profile.headline} /> : <Text style={[styles.headline, { color: L.text, fontFamily: comic }]}>{profile.headline}</Text>}
        {profile.id === 'danirawrrr' && full ? (
          <Pressable
            onPress={() => discover('saw-last-login')}
            style={styles.lastLogin}
          >
            <Text style={[styles.lastLoginText, { fontFamily: monoBold }]}>Last Login: 11/2/2011</Text>
            <Text style={styles.smallLight}>{sawRex ? 'Tap it. He already opened #1.' : 'It has been sitting in the header the whole time.'}</Text>
          </Pressable>
        ) : null}
        <View style={styles.columns}>
          <View style={styles.side}>
            <Box label="Contact" accent={L.accent}>
              <Line k="Mood" v={profile.mood} color={L.text} />
              <Line k="Age" v={profile.age} color={L.text} />
              <Line k="Location" v={profile.location} color={L.text} />
              <Line k="Last login" v={profile.id === 'danirawrrr' && full ? '11/2/2011' : '—'} color={L.text} />
            </Box>
            {profile.music ? (
              <Box label="Music" accent={L.accent}>
                <Text style={{ color: L.text, fontFamily: comic, fontSize: 13 }}>{profile.music}</Text>
                <View style={styles.player}>
                  <Text style={styles.playerText}>{profile.songAvailable ? '▶ playing' : 'This song is no longer available'}</Text>
                </View>
                {profile.wavampId ? (
                  <Pressable onPress={() => playSong(profile.wavampId!)}>
                    <Text style={{ color: L.link, fontFamily: uiBold, marginTop: 6 }}>Open the mp3 in Wavamp</Text>
                  </Pressable>
                ) : null}
              </Box>
            ) : null}
            {full && profile.top8 ? (
              <Box label="Top 8" accent={L.accent}>
                <View style={styles.top8}>
                  {profile.top8.map((id, i) => {
                    const friend = profileById(id);
                    return (
                      <Pressable key={id} style={[styles.topSlot, { borderColor: L.accent }]} onPress={() => onNav(`/${id}`)}>
                        <Text style={[styles.small, { color: L.link }]}>#{i + 1}</Text>
                        <Text style={{ color: L.text, fontFamily: comic, fontSize: 11 }} numberOfLines={2}>
                          {friend?.display ?? id}
                        </Text>
                      </Pressable>
                    );
                  })}
                </View>
              </Box>
            ) : null}
          </View>
          <View style={{ flex: 1, gap: 8 }}>
            <Box label="About me" accent={L.accent}>
              <Text style={[styles.body, { color: L.text, fontFamily: serif }]}>{profile.about}</Text>
            </Box>
            {profile.who ? (
              <Box label="Who I'd like to meet" accent={L.accent}>
                <Text style={[styles.body, { color: L.text, fontFamily: comic }]}>{profile.who}</Text>
              </Box>
            ) : null}
            {profile.interests ? (
              <Box label="Interests" accent={L.accent}>
                <Text style={[styles.body, { color: L.text }]}>{profile.interests}</Text>
              </Box>
            ) : null}
            {profile.heroes ? (
              <Box label="Heroes" accent={L.accent}>
                <Text style={[styles.body, { color: L.text, fontFamily: comic }]}>{profile.heroes}</Text>
              </Box>
            ) : null}
            {profile.band ? (
              <Box label="Band" accent={L.accent}>
                <Text style={[styles.body, { color: L.text }]}>{profile.band.members}</Text>
                {profile.band.songs.map((song) => (
                  <Text key={song.title} style={[styles.body, { color: L.text, marginTop: 6 }]}>
                    {song.title} — {song.note}
                  </Text>
                ))}
                {profile.band.show ? <Text style={[styles.body, { color: L.link, marginTop: 8 }]}>{profile.band.show}</Text> : null}
                {profile.band.flyerArt ? (
                  <View style={{ marginTop: 8 }}>
                    <PhotoLook shot={{ id: 'flyer', art: profile.band.flyerArt, camera: 'digicam', stamp: '10 12 06', quirks: ['tilt'], caption: 'the flyer, scanned crooked' }} width={260} />
                  </View>
                ) : null}
              </Box>
            ) : null}
            {!full ? (
              <Pressable onPress={() => onNav('/login')} style={styles.btn}>
                <Text style={styles.btnText}>Log in to see comments, bulletins, and her Top 8</Text>
              </Pressable>
            ) : null}
            {full && profile.blogs?.map((b) => (
              <Box key={b.id} label={`Blog · ${b.when}`} accent={L.accent}>
                <Text style={{ color: L.accent, fontFamily: impact, fontSize: 16 }}>{b.title}</Text>
                <Text style={[styles.body, { color: L.text }]}>{b.body}</Text>
              </Box>
            ))}
            {full && profile.bulletins?.map((b) => (
              <Box key={b.id} label={`Bulletin · ${b.when}`} accent={L.accent}>
                <Text style={{ color: L.accent, fontFamily: uiBold }}>{b.title}</Text>
                <Text style={[styles.body, { color: L.text, fontFamily: comic }]}>{b.body}</Text>
              </Box>
            ))}
            {full ? (
              <Box label="Comments" accent={L.accent}>
                {profile.comments.map((c) => {
                  const author = profileById(c.authorId);
                  return (
                    <Pressable key={c.id} onPress={() => onNav(`/${c.authorId}`)} style={styles.comment}>
                      <Text style={{ color: L.link, fontFamily: uiBold }}>{author?.display ?? c.authorId}</Text>
                      <Text style={{ color: L.text, fontFamily: comic, fontSize: 13 }}>{c.text}</Text>
                      <Text style={styles.small}>{c.when}</Text>
                    </Pressable>
                  );
                })}
              </Box>
            ) : null}
            {profile.photos.length ? (
              <Box label="Pics" accent={L.accent}>
                <ScrollView horizontal contentContainerStyle={{ gap: 10 }}>
                  {profile.photos.map((p) => (
                    <PhotoLook key={p.id} shot={p} />
                  ))}
                </ScrollView>
              </Box>
            ) : null}
            {L.credit ? <Text style={{ color: L.link, fontFamily: comic }}>{L.credit}</Text> : null}
            {profile.id === 'danirawrrr' && spaceIn ? <Text style={styles.smallLight}>rawr is all over this page. he can count them later.</Text> : null}
          </View>
        </View>
      </View>
    </ScrollView>
  );
}

function Glitter({ text }: { text: string }) {
  const [n, setN] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setN((x) => x + 1), 240);
    return () => clearInterval(t);
  }, []);
  return (
    <Text style={{ marginVertical: 4 }}>
      {text.split('').map((ch, i) => (
        <Text key={i} style={{ color: GLITTER[(n + i) % GLITTER.length], fontFamily: comic, fontSize: 20 }}>
          {ch}
        </Text>
      ))}
    </Text>
  );
}

function Login({ onNav }: { onNav: (path: string) => void }) {
  const [pw, setPw] = useState('');
  const [nudge, setNudge] = useState('');
  const unlockSpace = useRun((s) => s.unlockSpace);
  const spend = useRun((s) => s.spend);
  const submit = () => {
    const result = checkSpace(pw);
    if (result.ok) {
      unlockSpace();
      onNav('/danirawrrr');
      return;
    }
    spend('wrongPassword');
    setNudge(result.nudge);
  };
  return (
    <ScrollView style={{ backgroundColor: '#c5d5ef' }} contentContainerStyle={styles.page}>
      <Banner />
      <View style={styles.siteHead}><Text style={styles.logo}>OurSpace</Text></View>
      <Marquee text="★ log in ★ the servers are coming down ★ a flagged account stays flagged ★ " />
      <View style={styles.loginCard}>
        <Text style={styles.cardTitle}>Log in</Text>
        <Text style={styles.small}>Email: dani_rawrxo@coldmail.com</Text>
        <Text style={styles.bezel}>os pw = fave song (1 word) + his bday</Text>
        <Field value={pw} onChange={setPw} onSubmit={submit} placeholder="password" secure />
        <Pressable onPress={submit} style={styles.btn}>
          <Text style={styles.btnText}>Log in</Text>
        </Pressable>
        {nudge ? <Text style={styles.body}>{nudge}</Text> : null}
        <Pressable onPress={() => onNav('/danirawrrr')}>
          <Text style={styles.link}>Her public profile is not behind the password. The song is.</Text>
        </Pressable>
      </View>
    </ScrollView>
  );
}

function Box({ label, accent, children }: { label: string; accent: string; children: ReactNode }) {
  return (
    <View style={[styles.box, { borderColor: accent }]}>
      <Text style={[styles.boxLabel, { backgroundColor: accent }]}>{label}</Text>
      <View style={{ padding: 8 }}>{children}</View>
    </View>
  );
}

function Line({ k, v, color }: { k: string; v?: string; color: string }) {
  if (!v) return null;
  return (
    <Text style={{ color, fontFamily: ui, fontSize: 12 }}>
      <Text style={{ fontFamily: uiBold }}>{k}: </Text>
      {v}
    </Text>
  );
}

function Gone({ name }: { name: string }) {
  return (
    <View style={styles.gone}>
      <Text style={styles.goneTitle}>This profile is no longer available</Text>
      <Text style={styles.body}>{name} was flagged inactive. OurSpace already removed it. The critical pages she would have needed are still on this computer.</Text>
      <Text style={styles.small}>HTTP 404 · ourspace.com · 2006 layout, 2026 deletion</Text>
    </View>
  );
}

function Missing({ name }: { name: string }) {
  return (
    <View style={styles.gone}>
      <Text style={styles.goneTitle}>The page cannot be displayed</Text>
      <Text style={styles.body}>Internet Voyager cannot find {name}.</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  page: { padding: 12, gap: 8, width: 800, alignSelf: 'center' },
  banner: { backgroundColor: '#fff3b0', borderWidth: 1, borderColor: '#c9a227', padding: 6 },
  bannerText: { fontFamily: uiBold, fontSize: 12, color: '#5c4300' },
  siteHead: { backgroundColor: '#003399', paddingHorizontal: 8, paddingVertical: 4, borderBottomWidth: 3, borderBottomColor: '#ff9900' },
  logo: { fontFamily: impact, fontSize: 36, color: '#fff', letterSpacing: -1 },
  logoSmall: { fontFamily: impact, fontSize: 22, color: '#fff' },
  tag: { fontFamily: comic, fontSize: 16, color: '#e85d04', marginTop: -6 },
  loginCard: { backgroundColor: '#fff', borderWidth: 2, borderColor: '#1d4e89', padding: 10, gap: 6 },
  cardTitle: { fontFamily: uiBold, fontSize: 16, color: '#1d4e89' },
  small: { fontFamily: ui, fontSize: 11, color: '#555' },
  smallLight: { fontFamily: ui, fontSize: 11, color: '#ccc' },
  bezel: { fontFamily: comic, fontSize: 16, backgroundColor: '#fff4a3', color: '#222', padding: 8, transform: [{ rotate: '-1deg' }] },
  btn: { backgroundColor: '#1d4e89', padding: 8, alignSelf: 'flex-start' },
  btnText: { color: '#fff', fontFamily: uiBold, fontSize: 13 },
  link: { color: '#0b63ce', fontFamily: ui, textDecorationLine: 'underline', marginTop: 6 },
  grid: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  person: { width: 180, backgroundColor: '#fff', borderWidth: 2, padding: 6 },
  personName: { fontFamily: comic, fontSize: 13, color: '#111' },
  struck: { textDecorationLine: 'line-through', color: '#888' },
  profile: { borderWidth: 4, padding: 8 },
  display: { fontSize: 22 },
  headline: { fontSize: 16, marginVertical: 4 },
  lastLogin: { backgroundColor: '#2a0a18', borderWidth: 1, borderColor: '#ff4fa3', padding: 8, marginVertical: 6 },
  lastLoginText: { color: '#ffb703', fontSize: 16 },
  columns: { flexDirection: 'row', gap: 8 },
  side: { width: 230, gap: 8 },
  box: { borderWidth: 2, backgroundColor: 'rgba(0,0,0,0.25)' },
  boxLabel: { color: '#fff', fontFamily: uiBold, fontSize: 12, paddingHorizontal: 6, paddingVertical: 2 },
  body: { fontFamily: ui, fontSize: 13, lineHeight: 18 },
  top8: { flexDirection: 'row', flexWrap: 'wrap', gap: 4 },
  topSlot: { width: 100, borderWidth: 1, padding: 4, backgroundColor: 'rgba(255,255,255,0.04)' },
  player: { marginTop: 6, backgroundColor: '#111', padding: 6, borderWidth: 1, borderColor: '#444' },
  playerText: { color: '#f66', fontFamily: uiBold, fontSize: 12 },
  comment: { borderTopWidth: 1, borderTopColor: 'rgba(255,255,255,0.15)', paddingVertical: 6, gap: 2 },
  gone: { padding: 24, backgroundColor: '#fff', gap: 8, minHeight: 240 },
  goneTitle: { fontFamily: serif, fontSize: 26, color: '#333' },
});
