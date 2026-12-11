import { useEffect, useState, type ReactNode } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import Svg, { Circle, Defs, Ellipse, Path, Pattern, Rect } from 'react-native-svg';
import { Picture } from '@joist/media/Picture';
import { profileById, PROFILES } from '@game/content/profiles';
import type { HtmlTheme, Profile } from '@game/content/types';
import { isDeleted } from '@game/content/schedule';
import { shutdownLine } from '@game/content/costs';
import { checkSpace } from '@game/content/puzzles';
import { useRun } from '@game/state';
import { BrynnThread } from './Web2006';
import { PhotoLook } from '../photo/PhotoLook';
import { Field } from '../input/keys';
import { comic, impact, monoBold, ui, uiBold } from '../ui/type';
import { Marquee } from '../os/chrome';
import { OurSpaceWordmark } from '../os/OurSpaceMark';

const NAV = ['Home', 'Browse', 'Search', 'Invite', 'Film', 'Mail', 'Blog', 'Favorites', 'Forum', 'Groups', 'Events', 'Videos', 'Music', 'Comedy', 'Classifieds'];
const CONTACT = ['Add to Friends', 'Send Message', 'Forward to Friend', 'Add to Favorites', 'Instant Message', 'Block User', 'Add to Group', 'Rank User'];

export function OurSpace({ urlPath, onNav }: { urlPath: string; onNav: (path: string) => void }) {
  const elapsed = useRun((s) => s.elapsed);
  const frozen = useRun((s) => s.frozen);
  const spaceIn = useRun((s) => s.spaceIn);
  const purged = useRun((s) => s.purged);
  const id = urlPath.replace(/^\//, '').split('/')[0];
  if (purged) {
    return (
      <View style={{ backgroundColor: '#fff' }}>
        <Chrome onNav={onNav} />
        <View style={{ padding: 16, gap: 8 }}>
          <Text style={styles.goneTitle}>This page cannot be displayed</Text>
          <Text style={styles.body}>OurSpace is offline. The servers finished the deletion. Her profile is gone with them.</Text>
        </View>
      </View>
    );
  }
  if (!id || id === 'login') return <Home onNav={onNav} elapsed={elapsed} frozen={frozen} />;
  if (id === 'browse' || id === 'search') return <Browse elapsed={elapsed} onNav={onNav} />;
  const profile = profileById(id);
  if (!profile) return <Missing name={id} onNav={onNav} />;
  if (isDeleted(profile, elapsed)) return <Gone name={profile.display} onNav={onNav} />;
  const full = profile.id === 'danirawrrr' ? spaceIn : true;
  return <ProfilePage profile={profile} full={full} onNav={onNav} />;
}

function ProfilePage({ profile, full, onNav }: { profile: Profile; full: boolean; onNav: (path: string) => void }) {
  const discover = useRun((s) => s.discover);
  const playSong = useRun((s) => s.playSong);
  const unlocked = useRun((s) => s.unlocked);
  const albumIn = useRun((s) => s.albumIn);
  const savePage = useRun((s) => s.savePage);
  const [source, setSource] = useState(false);
  const [pics, setPics] = useState(false);
  useEffect(() => {
    if (profile.id !== 'danirawrrr' || !full) return;
    discover('saw-layout');
    discover('saw-song-dead');
    discover('saw-top8');
    discover('saw-music');
  }, [profile.id, full, discover]);
  useEffect(() => {
    if (profile.id === 'lilrexrawr') discover('saw-lil-rex');
  }, [profile.id, discover]);

  const html = profile.layout.style === 'html';
  const theme = profile.layout.theme ?? 'stars';
  const name = profile.shortName ?? profile.display;
  const ink = html ? '#fff' : '#000';
  const link = html ? '#ffe14a' : '#003399';
  const head = html ? themeAccent(theme) : '#6698cb';
  return (
    <View style={{ backgroundColor: html ? '#111' : '#e5e5e5' }}>
      <Chrome onNav={onNav} />
      {html ? <Marquee text={`★ welcome to ${name}'s profile ★ thx for the add ★ pc4pc ★ `} /> : null}
      <View style={[styles.sheet, html && styles.sheetHtml]}>
        {html ? <ThemeTile theme={theme} /> : null}
        <View style={{ padding: 8, gap: 6, zIndex: 1 }}>
          {html ? <Text style={[styles.welcome, { fontFamily: impact, color: themeAccent(theme) }]}>Welcome to my profile</Text> : null}
          <View style={styles.columns}>
            <View style={styles.left}>
              <View style={html ? { backgroundColor: 'rgba(0,0,0,0.92)', borderWidth: 2, borderColor: themeAccent(theme), padding: 6, gap: 6 } : { gap: 6 }}>
              <Text style={[styles.profileName, { color: html ? themeAccent(theme) : '#003399', fontFamily: html ? impact : uiBold }]}>{profile.display}</Text>
              <Thumb art={profile.photos[0]?.art} size={html ? 180 : 200} />
              </View>
              <Text style={[styles.meta, { color: ink, fontFamily: ui }]}>
                {profile.sex ? `${profile.sex}\n` : ''}
                {profile.age ? `${profile.age} years old\n` : ''}
                {profile.location}
              </Text>
              {profile.id === 'danirawrrr' && full ? (
                <Pressable onPress={() => discover('saw-last-login')}>
                  <Text style={[styles.meta, { color: '#ffb703', fontFamily: monoBold }]}>Last Login: 11/2/2011</Text>
                </Pressable>
              ) : (
                <Text style={[styles.meta, { color: ink }]}>Last Login: {profile.id === 'tom' ? 'today, obviously' : '10/13/2006'}</Text>
              )}
              <Text style={[styles.headline, { color: html ? '#ffe14a' : '#ff3399', fontFamily: comic }]}>{profile.headline}</Text>
              <Text style={[styles.meta, { color: ink }]}>
                View My:{' '}
                <Text style={{ color: link, textDecorationLine: 'underline' }} onPress={() => setPics((v) => !v)}>Pics</Text>
                {' | '}
                <Text style={{ color: link }}>Videos</Text>
              </Text>
              {profile.layout.contact === 'bat-heart' ? <BatHeart /> : <ContactBox name={name} head={head} ink={ink} link={link} html={html} />}
              {profile.id === 'danirawrrr' && unlocked ? (
                <Pressable onPress={() => setSource((v) => !v)}><Text style={{ color: link, fontFamily: ui, fontSize: 12 }}>View source</Text></Pressable>
              ) : null}
              {source ? <Text style={{ color: ink, fontFamily: ui, fontSize: 12 }}>{'<!-- rex. im ok. i see u. u got so tall. look for the dinosaur. -->'}{'\n'}edited 11/2/2011</Text> : null}
              <Table title="OurSpace URL" head={head} html={html}>
                <Text style={{ color: link, fontFamily: ui, fontSize: 12 }}>www.ourspace.com/{profile.id}</Text>
              </Table>
              <Table title={`${name}'s Interests`} head={head} html={html}>
                <Row k="General" v={profile.interests} ink={ink} />
                <Row k="Music" v={profile.music} ink={ink} />
                <Row k="Movies" v="whatever is at the mall" ink={ink} />
                <Row k="Television" v="the good cartoons" ink={ink} />
                <Row k="Books" v="the ones with the corners turned down" ink={ink} />
                <Row k="Heroes" v={profile.heroes} ink={ink} />
              </Table>
              <Table title="Details" head={head} html={html}>
                <Row k="Status" v={profile.mood ?? 'single'} ink={ink} />
                <Row k="Here for" v="friends" ink={ink} />
                <Row k="Hometown" v={profile.hometown ?? profile.location} ink={ink} />
                <Row k="Occupation" v={profile.school ? 'student' : 'online'} ink={ink} />
              </Table>
              <Table title="Schools" head={head} html={html}>
                <Text style={{ color: ink, fontFamily: ui, fontSize: 12 }}>{profile.school ?? 'not listed'}</Text>
              </Table>
            </View>
            <View style={styles.right}>
              <Table title="" head={head} html={html} bare>
                <Text style={{ color: ink, fontFamily: uiBold, fontSize: 13 }}>{name} is in your extended network</Text>
              </Table>
              <Player profile={profile} html={html} onPlay={playSong} />
              {profile.blogs?.[0] ? (
                <Table title="Latest Blog Entry" head={head} html={html}>
                  <Text style={{ color: html ? themeAccent(theme) : '#003399', fontFamily: html ? impact : uiBold }}>{profile.blogs[0].title}</Text>
                  <Text style={[styles.body, { color: ink, textAlign: html ? 'center' : 'left', fontFamily: html ? comic : ui }]}>{profile.blogs[0].body}</Text>
                  <Text style={styles.when}>{profile.blogs[0].when}</Text>
                </Table>
              ) : null}
              <Table title={`${name}'s Blurbs`} head={head} html={html}>
                <Text style={[styles.blurHead, { color: html ? themeAccent(theme) : '#003399', textAlign: html ? 'center' : 'left' }]}>About me:</Text>
                <Text style={[styles.body, { color: ink, textAlign: html ? 'center' : 'left', fontFamily: html ? comic : ui }]}>{full || profile.id !== 'danirawrrr' ? profile.about : 'Log in to read the rest of her page.'}</Text>
                {profile.who ? (
                  <>
                    <Text style={[styles.blurHead, { color: html ? themeAccent(theme) : '#003399', textAlign: html ? 'center' : 'left' }]}>Who I'd like to meet:</Text>
                    <Text style={[styles.body, { color: ink, textAlign: html ? 'center' : 'left', fontFamily: html ? comic : ui }]}>{profile.who}</Text>
                  </>
                ) : null}
              </Table>
              {full && profile.top8 ? (
                <Table title={`${name}'s Friend Space`} head={head} html={html}>
                  <Text style={{ color: ink, fontFamily: uiBold, fontSize: 12 }}>{name} has {profile.friendCount ?? profile.top8.length} friends.</Text>
                  <View style={styles.topGrid}>
                    {profile.top8.map((id, i) => {
                      const friend = profileById(id);
                      return (
                        <Pressable key={id} style={styles.topCell} onPress={() => onNav(`/${id}`)}>
                          <Thumb art={friend?.photos[0]?.art} size={70} />
                          <Text style={{ color: link, fontFamily: ui, fontSize: 10, textAlign: 'center' }} numberOfLines={2}>{friend?.shortName ?? friend?.display ?? id}</Text>
                          <Text style={styles.when}>#{i + 1}</Text>
                        </Pressable>
                      );
                    })}
                  </View>
                </Table>
              ) : null}
              {!full ? (
                <Pressable onPress={() => onNav('/login')} style={styles.loginBtn}><Text style={styles.loginBtnText}>Log in to see comments and her Top 8</Text></Pressable>
              ) : null}
              {full ? (
                <Table title={`${name}'s Friends Comments`} head={head} html={html}>
                  {profile.comments.map((c) => {
                    const author = profileById(c.authorId);
                    return (
                      <Pressable key={c.id} style={styles.comment} onPress={() => onNav(`/${c.authorId}`)}>
                        <Thumb art={author?.photos[0]?.art} size={56} />
                        <View style={{ flex: 1 }}>
                          <Text style={{ color: link, fontFamily: uiBold, fontSize: 12 }}>{author?.display ?? c.authorId}</Text>
                          <Text style={[styles.body, { color: ink }]}>{c.text}</Text>
                          <Text style={styles.when}>{c.when}</Text>
                        </View>
                      </Pressable>
                    );
                  })}
                </Table>
              ) : null}
              {pics && profile.photos.length ? (
                <Table title="Pics" head={head} html={html}>
                  <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8 }}>
                    {profile.photos.map((p) => <PhotoLook key={p.id} shot={p} width={150} />)}
                  </View>
                </Table>
              ) : null}
              {profile.band ? (
                <Table title="Songs" head={head} html={html}>
                  <Text style={{ color: ink, fontFamily: ui, fontSize: 12 }}>{profile.band.members}</Text>
                  {profile.band.show ? <Text style={{ color: ink, fontFamily: ui, fontSize: 12 }}>{profile.band.show}</Text> : null}
                  {profile.band.songs.map((s) => (
                    <Text key={s.title} style={{ color: ink, fontFamily: ui, fontSize: 12 }}>
                      <Text style={{ fontFamily: uiBold }}>{s.title}. </Text>
                      {s.title.startsWith('Maple') && albumIn
                        ? 'January 2007. A silver dog, and north. Jared drove her to the Columbus bus. Ingrid took her in. She cut contact in 2010 to keep him safe.'
                        : s.note}
                    </Text>
                  ))}
                </Table>
              ) : null}
              {profile.id === 'brynnsoscene' && unlocked ? <BrynnThread onDone={() => undefined} /> : null}
              {unlocked ? (
                <Pressable onPress={() => savePage(profile.id)}><Text style={{ color: link, fontFamily: ui, fontSize: 12 }}>Save this page to the archive</Text></Pressable>
              ) : null}
              {profile.layout.credit ? <Text style={{ color: link, fontFamily: comic, fontSize: 12 }}>{profile.layout.credit}</Text> : null}
            </View>
          </View>
        </View>
      </View>
    </View>
  );
}

function Home({ onNav, elapsed, frozen }: { onNav: (path: string) => void; elapsed: number; frozen: boolean }) {
  const [email, setEmail] = useState('dani_rawrxo@coldmail.com');
  const [pw, setPw] = useState('');
  const [remember, setRemember] = useState(true);
  const [nudge, setNudge] = useState('');
  const [closed, setClosed] = useState(false);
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
  const cool = ['brynnsoscene', 'marisolxsparkles', 'tom', 'sadiehawkinsriot'].map((id) => profileById(id)!).filter(Boolean);
  return (
    <View style={{ backgroundColor: '#fff' }}>
      <Chrome onNav={onNav} />
      <View style={{ padding: 8, gap: 8 }}>
        <Text style={styles.shutdown}>{shutdownLine(elapsed, frozen)}. Logging in will not save a flagged account.</Text>
        <View style={styles.homeTop}>
          <View style={{ flex: 1.2, gap: 8 }}>
            <Text style={[styles.section, { fontFamily: uiBold }]}>Cool New People</Text>
            <View style={styles.coolRow}>
              {cool.map((p) => (
                <Pressable key={p.id} onPress={() => onNav(`/${p.id}`)} style={styles.coolCard}>
                  <Thumb art={p.photos[0]?.art} size={64} />
                  <Text style={styles.coolName} numberOfLines={1}>{p.shortName ?? p.display}</Text>
                </Pressable>
              ))}
            </View>
            <Box title="Featured Music Video">
              <View style={styles.video}>
                <Text style={styles.videoPlay}>▶</Text>
                <Text style={styles.videoLabel}>Skateland, Friday — all ages</Text>
              </View>
            </Box>
          </View>
          <View style={styles.loginBox}>
            <Text style={styles.loginHead}>Member Login</Text>
            <Text style={styles.loginLabel}>E-Mail:</Text>
            <Field value={email} onChange={setEmail} />
            <Text style={styles.loginLabel}>Password:</Text>
            <Field value={pw} onChange={setPw} onSubmit={submit} secure />
            <Pressable onPress={() => setRemember((v) => !v)} style={styles.remember}>
              <View style={[styles.boxCheck, remember && styles.boxCheckOn]} />
              <Text style={styles.loginLabel}>Remember Me</Text>
            </Pressable>
            <View style={{ flexDirection: 'row', gap: 8 }}>
              <Pressable onPress={submit} style={styles.loginBtn}><Text style={styles.loginBtnText}>LOGIN</Text></Pressable>
              <Pressable onPress={() => setClosed(true)} style={styles.signupBtn}><Text style={styles.loginBtnText}>SIGN UP!</Text></Pressable>
            </View>
            <Pressable onPress={() => setNudge('The note on the monitor is the hint. One word from the song, then his birthday.')}>
              <Text style={styles.forgot}>Forgot your password?</Text>
            </Pressable>
            {nudge ? <Text style={styles.nudge}>{nudge}</Text> : null}
            {closed ? <Text style={styles.nudge}>New accounts are closed. The lights are going out.</Text> : null}
          </View>
        </View>
        <View style={styles.homeMid}>
          <Box title="Featured Artist">
            <Pressable onPress={() => onNav('/thelamplighteffect')}>
              <Text style={styles.featureName}>The Lamplight Effect</Text>
              <Text style={styles.body}>Wren Lake. Leave the porchlight on. The player on their page says the song is gone. The file on her computer is not.</Text>
            </Pressable>
          </Box>
          <Box title="OurSpace Specials">
            <Text style={styles.body}>Layouts for trade. PC4PC. All-ages shows at the rink, six bucks, doors at 7.</Text>
            <Pressable onPress={() => onNav('/danirawrrr')}><Text style={styles.forgot}>view x.dani.x</Text></Pressable>
          </Box>
        </View>
        <View style={styles.footerGrid}>
          {['About', 'Safety', 'Jobs', 'Advertise'].map((t) => (
            <View key={t} style={styles.footerBox}>
              <Text style={styles.footerTitle}>{t}</Text>
              <Text style={styles.when}>{t === 'Safety' ? 'Tell a person, not a comment thread.' : 'OurSpace, 2006.'}</Text>
            </View>
          ))}
        </View>
        <Text style={styles.footerLinks}>Home | Browse | Search | Invite | Mail | Blog | Music | Videos</Text>
        <Text style={styles.when}>© 2006 OurSpace. a place for us. Not a real network.</Text>
      </View>
    </View>
  );
}

function Browse({ elapsed, onNav }: { elapsed: number; onNav: (path: string) => void }) {
  return (
    <View style={{ backgroundColor: '#fff' }}>
      <Chrome onNav={onNav} />
      <View style={{ padding: 8, gap: 6 }}>
        <Text style={[styles.section, { fontFamily: uiBold }]}>Browse</Text>
        {PROFILES.map((p) => {
          const gone = isDeleted(p, elapsed);
          return (
            <Pressable key={p.id} onPress={() => onNav(`/${p.id}`)} style={styles.browseRow}>
              <Thumb art={p.photos[0]?.art} size={36} />
              <View>
                <Text style={[styles.coolName, gone && { textDecorationLine: 'line-through', color: '#888' }]}>{p.display}</Text>
                <Text style={styles.when}>{gone ? 'This profile is no longer available' : p.headline}</Text>
              </View>
            </Pressable>
          );
        })}
      </View>
    </View>
  );
}

function Chrome({ onNav }: { onNav: (path: string) => void }) {
  return (
    <View style={styles.blueBar}>
      <View style={styles.blueTop}>
        <Pressable onPress={() => onNav('/')}>
          <OurSpaceWordmark />
        </Pressable>
        <View style={styles.searchRow}>
          <Text style={styles.searchLabel}>Search</Text>
          <View style={styles.searchFake}><Text style={styles.when}>names, bands, rawr</Text></View>
        </View>
      </View>
      <Text style={styles.nav}>
        {NAV.map((item, i) => (
          <Text key={item}>
            {i ? ' | ' : ''}
            <Text onPress={() => onNav(item === 'Home' ? '/' : item === 'Mail' ? '/login' : '/browse')} style={styles.navItem}>{item}</Text>
          </Text>
        ))}
      </Text>
    </View>
  );
}

function ContactBox({ name, head, ink, link, html }: { name: string; head: string; ink: string; link: string; html: boolean }) {
  return (
    <Table title={`Contacting ${name}`} head={head} html={html}>
      {CONTACT.map((label) => (
        <Text key={label} style={[styles.contactLink, { color: link }]}>{label}</Text>
      ))}
    </Table>
  );
}

function BatHeart() {
  return (
    <View style={styles.batBox}>
      <Svg width={160} height={110} viewBox="0 0 160 110">
        <Path d="M80 28 C60 8 20 18 8 48 C28 40 48 48 62 62 C48 70 20 78 10 100 C40 86 62 78 80 90 C98 78 120 86 150 100 C140 78 112 70 98 62 C112 48 132 40 152 48 C140 18 100 8 80 28 Z" fill="#1a0614" stroke="#ff4fa3" strokeWidth="2" />
        <Path d="M80 40 C68 32 52 40 58 54 C66 48 74 50 80 58 C86 50 94 48 102 54 C108 40 92 32 80 40 Z" fill="#ff4fa3" />
      </Svg>
      <View style={styles.batLinks}>
        {CONTACT.map((label) => (
          <Text key={label} style={styles.batLink}>{label}</Text>
        ))}
      </View>
    </View>
  );
}

function Player({ profile, html, onPlay }: { profile: Profile; html: boolean; onPlay: (id: string) => void }) {
  if (!profile.music) return null;
  return (
    <View style={[styles.player, html && styles.playerHtml]}>
      <Text style={styles.playerKicker}>▶ autoplay</Text>
      <Text style={{ color: '#fff', fontFamily: comic, fontSize: 13 }}>{profile.music}</Text>
      <Text style={styles.playerGone}>{profile.songAvailable ? 'playing' : 'This song is no longer available'}</Text>
      {profile.wavampId ? (
        <Pressable onPress={() => onPlay(profile.wavampId!)}><Text style={styles.playerOpen}>Open the mp3 in Wavamp</Text></Pressable>
      ) : null}
    </View>
  );
}

function Table({ title, head, html, bare, children }: { title: string; head: string; html: boolean; bare?: boolean; children: ReactNode }) {
  return (
    <View style={[styles.table, { borderColor: head, backgroundColor: html ? 'rgba(0,0,0,0.55)' : '#fff' }]}>
      {title && !bare ? <Text style={[styles.tableHead, { backgroundColor: head }]}>{title}</Text> : null}
      <View style={{ padding: 6, gap: 3 }}>{children}</View>
    </View>
  );
}

function Row({ k, v, ink }: { k: string; v?: string; ink: string }) {
  return (
    <Text style={{ color: ink, fontFamily: ui, fontSize: 11 }}>
      <Text style={{ fontFamily: uiBold }}>{k}: </Text>{v || '—'}
    </Text>
  );
}

function Box({ title, children }: { title: string; children: ReactNode }) {
  return (
    <View style={styles.homeBox}>
      <Text style={styles.homeBoxTitle}>{title}</Text>
      <View style={{ padding: 6 }}>{children}</View>
    </View>
  );
}

function Thumb({ art, size }: { art?: string; size: number }) {
  if (!art) return <View style={{ width: size, height: size, backgroundColor: '#99b' }} />;
  return (
    <View style={{ width: size, height: size, overflow: 'hidden', borderWidth: 1, borderColor: '#003399', backgroundColor: '#222' }}>
      <Picture art={art} fill />
    </View>
  );
}

function themeAccent(theme: HtmlTheme) {
  if (theme === 'teal') return '#2ee6d6';
  if (theme === 'leopard') return '#6b3a1f';
  if (theme === 'checker') return '#ffe14a';
  if (theme === 'nib') return '#ff7ad9';
  return '#ff4fa3';
}

function ThemeTile({ theme }: { theme: HtmlTheme }) {
  return (
    <Svg style={[StyleSheet.absoluteFill, { zIndex: 0 }]} pointerEvents="none">
      <Defs>
        {theme === 'stars' ? (
          <Pattern id="tile" width="36" height="36" patternUnits="userSpaceOnUse">
            <Rect width="36" height="36" fill="#14040f" />
            <Path d="M8 2 L9 6 L13 6 L10 8 L11 12 L8 10 L5 12 L6 8 L3 6 L7 6 Z" fill="#ff4fa3" />
          </Pattern>
        ) : null}
        {theme === 'checker' ? (
          <Pattern id="tile" width="24" height="24" patternUnits="userSpaceOnUse">
            <Rect width="24" height="24" fill="#111" />
            <Rect width="12" height="12" fill="#ff4fa3" />
            <Rect x="12" y="12" width="12" height="12" fill="#ff4fa3" />
          </Pattern>
        ) : null}
        {theme === 'leopard' ? (
          <Pattern id="tile" width="48" height="48" patternUnits="userSpaceOnUse">
            <Rect width="48" height="48" fill="#e6c48a" />
            <Ellipse cx="12" cy="14" rx="7" ry="5" fill="#6b3a1f" />
            <Ellipse cx="34" cy="10" rx="6" ry="4" fill="#4a2612" />
            <Ellipse cx="28" cy="32" rx="8" ry="5" fill="#6b3a1f" />
            <Ellipse cx="8" cy="38" rx="5" ry="4" fill="#4a2612" />
          </Pattern>
        ) : null}
        {theme === 'nib' ? (
          <Pattern id="tile" width="54" height="54" patternUnits="userSpaceOnUse">
            <Rect width="54" height="54" fill="#2a0a18" />
            <Circle cx="27" cy="28" r="14" fill="#ff8ec4" />
            <Circle cx="22" cy="26" r="2" fill="#1a0610" />
            <Circle cx="32" cy="26" r="2" fill="#1a0610" />
            <Path d="M27 30 L29 34 L25 34 Z" fill="#fff" />
            <Path d="M20 16 L23 22 L17 22 Z" fill="#ff4fa3" />
          </Pattern>
        ) : null}
        {theme === 'teal' ? (
          <Pattern id="tile" width="28" height="28" patternUnits="userSpaceOnUse">
            <Rect width="28" height="28" fill="#062a2e" />
            <Circle cx="6" cy="6" r="2" fill="#2ee6d6" />
            <Circle cx="20" cy="18" r="2" fill="#ff7ad9" />
          </Pattern>
        ) : null}
      </Defs>
      <Rect width="100%" height="100%" fill="url(#tile)" />
    </Svg>
  );
}

function Gone({ name, onNav }: { name: string; onNav: (p: string) => void }) {
  return (
    <View style={{ backgroundColor: '#fff' }}>
      <Chrome onNav={onNav} />
      <View style={{ padding: 16, gap: 8 }}>
        <Text style={styles.goneTitle}>This profile is no longer available</Text>
        <Text style={styles.body}>{name} was flagged inactive. OurSpace already removed it.</Text>
      </View>
    </View>
  );
}

function Missing({ name, onNav }: { name: string; onNav: (p: string) => void }) {
  return (
    <View style={{ backgroundColor: '#fff' }}>
      <Chrome onNav={onNav} />
      <View style={{ padding: 16 }}>
        <Text style={styles.goneTitle}>The page cannot be displayed</Text>
        <Text style={styles.body}>{name}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  blueBar: { backgroundColor: '#003399' },
  blueTop: { flexDirection: 'row', alignItems: 'flex-end', justifyContent: 'space-between', paddingHorizontal: 8, paddingTop: 4 },
  logo: { color: '#fff', fontFamily: impact, fontSize: 28, letterSpacing: -1 },
  tagline: { color: '#ff9900', fontFamily: comic, fontSize: 13, marginTop: -4 },
  searchRow: { flexDirection: 'row', alignItems: 'center', gap: 4, marginBottom: 4 },
  searchLabel: { color: '#fff', fontFamily: ui, fontSize: 11 },
  searchFake: { backgroundColor: '#fff', paddingHorizontal: 6, paddingVertical: 2, minWidth: 120 },
  nav: { color: '#fff', fontFamily: ui, fontSize: 11, paddingHorizontal: 8, paddingBottom: 4 },
  navItem: { color: '#fff', fontFamily: uiBold, fontSize: 11 },
  sheet: { position: 'relative' },
  sheetHtml: { overflow: 'hidden', borderWidth: 4, borderColor: '#ff4fa3', margin: 6 },
  columns: { flexDirection: 'row', gap: 8 },
  left: { width: 250, gap: 6 },
  right: { flex: 1, gap: 6 },
  profileName: { fontSize: 18 },
  meta: { fontSize: 12, lineHeight: 16 },
  headline: { fontSize: 14 },
  welcome: { fontSize: 22, textAlign: 'center' },
  table: { borderWidth: 1 },
  tableHead: { color: '#fff', fontFamily: uiBold, fontSize: 12, paddingHorizontal: 6, paddingVertical: 2 },
  body: { fontSize: 12, lineHeight: 16 },
  blurHead: { fontFamily: uiBold, fontSize: 13, marginTop: 4 },
  when: { color: '#888', fontFamily: ui, fontSize: 10 },
  contactLink: { fontFamily: ui, fontSize: 12, textDecorationLine: 'underline' },
  topGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 6 },
  topCell: { width: 78, alignItems: 'center' },
  comment: { flexDirection: 'row', gap: 6, paddingVertical: 4, borderTopWidth: 1, borderTopColor: 'rgba(128,128,128,0.35)' },
  player: { backgroundColor: '#111', padding: 6, borderWidth: 1, borderColor: '#6698cb', gap: 2 },
  playerHtml: { borderColor: '#ffe14a' },
  playerKicker: { color: '#b6ff4a', fontFamily: uiBold, fontSize: 10, letterSpacing: 1 },
  playerGone: { color: '#f66', fontFamily: uiBold, fontSize: 11 },
  playerOpen: { color: '#7af0ff', fontFamily: uiBold, fontSize: 12, textDecorationLine: 'underline' },
  batBox: { borderWidth: 2, borderColor: '#ff4fa3', backgroundColor: 'rgba(0,0,0,0.55)', alignItems: 'center', padding: 6 },
  batLinks: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'center', gap: 4 },
  batLink: { color: '#ffe14a', fontFamily: uiBold, fontSize: 10, textDecorationLine: 'underline' },
  shutdown: { backgroundColor: '#fff3b0', color: '#5c4300', fontFamily: uiBold, fontSize: 11, padding: 4 },
  homeTop: { flexDirection: 'row', gap: 8 },
  section: { color: '#003399', fontSize: 16 },
  coolRow: { flexDirection: 'row', gap: 8 },
  coolCard: { width: 80, alignItems: 'center', gap: 2 },
  coolName: { color: '#003399', fontFamily: uiBold, fontSize: 11 },
  video: { height: 90, backgroundColor: '#000', alignItems: 'center', justifyContent: 'center' },
  videoPlay: { color: '#fff', fontSize: 28 },
  videoLabel: { color: '#ccc', fontFamily: ui, fontSize: 11 },
  loginBox: { width: 230, borderWidth: 1, borderColor: '#003399', backgroundColor: '#eef5ff', padding: 8, gap: 4 },
  loginHead: { color: '#003399', fontFamily: uiBold, fontSize: 16 },
  loginLabel: { color: '#003399', fontFamily: ui, fontSize: 12 },
  remember: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  boxCheck: { width: 12, height: 12, borderWidth: 1, borderColor: '#003399', backgroundColor: '#fff' },
  boxCheckOn: { backgroundColor: '#003399' },
  loginBtn: { backgroundColor: '#003399', paddingHorizontal: 8, paddingVertical: 4, alignSelf: 'flex-start' },
  signupBtn: { backgroundColor: '#ff9900', paddingHorizontal: 8, paddingVertical: 4 },
  loginBtnText: { color: '#fff', fontFamily: uiBold, fontSize: 12 },
  forgot: { color: '#003399', fontFamily: ui, fontSize: 11, textDecorationLine: 'underline' },
  nudge: { color: '#5c4300', fontFamily: ui, fontSize: 11 },
  homeMid: { flexDirection: 'row', gap: 8 },
  homeBox: { flex: 1, borderWidth: 1, borderColor: '#003399' },
  homeBoxTitle: { backgroundColor: '#003399', color: '#fff', fontFamily: uiBold, fontSize: 13, paddingHorizontal: 6, paddingVertical: 2 },
  featureName: { color: '#003399', fontFamily: uiBold, fontSize: 16 },
  footerGrid: { flexDirection: 'row', gap: 6 },
  footerBox: { flex: 1, borderWidth: 1, borderColor: '#99b', padding: 6, backgroundColor: '#f4f7fb' },
  footerTitle: { color: '#003399', fontFamily: uiBold, fontSize: 12 },
  footerLinks: { color: '#003399', fontFamily: ui, fontSize: 11, textAlign: 'center' },
  browseRow: { flexDirection: 'row', gap: 8, alignItems: 'center', paddingVertical: 4, borderBottomWidth: 1, borderBottomColor: '#ddd' },
  goneTitle: { fontFamily: uiBold, fontSize: 20, color: '#333' },
});
