import { createSavedStore } from '@joist/save/storage';
import { useClock } from '@joist/harbor/clock';
import { COSTS, START_ISO, type CostKey } from './content/costs';
import { CLOCK_TEXTS, HINTS } from './content/world';

export interface Bubble {
  id: string;
  thread: string;
  from: 'them' | 'owen';
  text: string;
}

export type Phase = 'boot' | 'room' | 'login' | 'desktop';
export type WindowId = 'voyager' | 'wavamp' | 'bim' | 'phone' | 'files' | 'paint' | 'mail' | 'mines' | null;
export type FileRoot = 'docs' | 'pictures' | 'recycle';

interface Data {
  elapsed: number;
  frozen: boolean;
  unlocked: boolean;
  devUnlocked: boolean;
  phase: Phase;
  osIn: boolean;
  spaceIn: boolean;
  mailIn: boolean;
  zipIn: boolean;
  discoveries: string[];
  noticedDeletes: string[];
  firedEvents: string[];
  dialogue: Bubble[];
  readThreads: string[];
  askedHints: string[];
  openedApps: string[];
  windowId: WindowId;
  filesRoot: FileRoot;
  openFileId: string | null;
  voyagerUrl: string;
  songId: string | null;
  songOn: boolean;
  paywall: boolean;
  toasts: string[];
}

interface Actions {
  spend: (key: CostKey) => void;
  discover: (id: string) => void;
  setPhase: (phase: Phase) => void;
  unlockOs: () => void;
  unlockSpace: () => void;
  unlockMail: () => void;
  unlockZip: () => void;
  openWindow: (id: Exclude<WindowId, null>) => void;
  closeWindow: () => void;
  go: (url: string) => void;
  setFiles: (root: FileRoot, fileId?: string | null) => void;
  playSong: (id: string) => void;
  stopSong: () => void;
  readThread: (id: string) => void;
  askHint: (kind: string) => void;
  noticeDeletes: (ids: string[]) => void;
  fireEvents: (ids: string[]) => void;
  pushToast: (text: string) => void;
  dismissToast: () => void;
  dismissPaywall: () => void;
  unlockGame: () => void;
  applyShot: (shot: string) => void;
  reset: () => void;
}

export type RunState = Data & Actions;

const blank = (): Data => ({
  elapsed: 0,
  frozen: false,
  unlocked: false,
  devUnlocked: false,
  phase: 'boot',
  osIn: false,
  spaceIn: false,
  mailIn: false,
  zipIn: false,
  discoveries: [],
  noticedDeletes: [],
  firedEvents: [],
  dialogue: [],
  readThreads: [],
  askedHints: [],
  openedApps: [],
  windowId: null,
  filesRoot: 'docs',
  openFileId: null,
  voyagerUrl: 'http://www.ourspace.com/',
  songId: null,
  songOn: false,
  paywall: false,
  toasts: [],
});

function tick(getElapsed: number, frozen: boolean, mins: number): number {
  if (frozen || mins <= 0) return getElapsed;
  useClock.getState().advance(mins);
  return getElapsed + mins;
}

let bubble = 0;

export const useRun = createSavedStore<RunState>(
  'last-login/run',
  (set, get) => ({
    ...blank(),
    spend: (key) => set({ elapsed: tick(get().elapsed, get().frozen, COSTS[key]) }),
    discover: (id) => {
      const s = get();
      const hook = id === 'saw-last-login' && !s.unlocked && !s.devUnlocked;
      if (s.discoveries.includes(id)) {
        if (hook) {
          useClock.getState().pause();
          set({ paywall: true, frozen: true });
        }
        return;
      }
      if (hook) useClock.getState().pause();
      set({ discoveries: [...s.discoveries, id], paywall: hook || s.paywall, frozen: hook || s.frozen });
    },
    setPhase: (phase) => set({ phase }),
    unlockOs: () => set({ osIn: true, phase: 'desktop', elapsed: tick(get().elapsed, get().frozen, COSTS.crackPassword) }),
    unlockSpace: () => {
      const s = get();
      set({
        spaceIn: true,
        voyagerUrl: 'http://www.ourspace.com/danirawrrr',
        windowId: 'voyager',
        elapsed: tick(s.elapsed, s.frozen, COSTS.crackPassword),
      });
    },
    unlockMail: () => set({ mailIn: true, elapsed: tick(get().elapsed, get().frozen, COSTS.crackPassword) }),
    unlockZip: () => set({ zipIn: true, elapsed: tick(get().elapsed, get().frozen, COSTS.crackPassword) }),
    openWindow: (id) => {
      const s = get();
      const first = !s.openedApps.includes(id);
      set({
        windowId: id,
        openedApps: first ? [...s.openedApps, id] : s.openedApps,
        elapsed: first ? tick(s.elapsed, s.frozen, COSTS.openApp) : s.elapsed,
      });
    },
    closeWindow: () => set({ windowId: null }),
    go: (url) => {
      const s = get();
      set({ windowId: 'voyager', voyagerUrl: url, elapsed: tick(s.elapsed, s.frozen, COSTS.openPage) });
    },
    setFiles: (root, fileId = null) => set({ filesRoot: root, openFileId: fileId, windowId: 'files' }),
    playSong: (id) => set({ songId: id, songOn: true, windowId: 'wavamp' }),
    stopSong: () => set({ songOn: false }),
    readThread: (id) => {
      const s = get();
      set({ readThreads: s.readThreads.includes(id) ? s.readThreads : [...s.readThreads, id] });
    },
    askHint: (kind) => {
      const s = get();
      if (s.askedHints.includes(kind)) return;
      const hint = HINTS.find((h) => h.kind === kind);
      if (!hint) return;
      const add = (from: Bubble['from'], text: string): Bubble => ({ id: `b${bubble++}`, thread: 'marcus', from, text });
      const dialogue = [...s.dialogue, add('owen', hint.owen), add('them', hint.marcus)];
      if (hint.owenAgain) dialogue.push(add('owen', hint.owenAgain));
      set({
        dialogue,
        askedHints: [...s.askedHints, kind],
        readThreads: s.readThreads.includes('marcus') ? s.readThreads : [...s.readThreads, 'marcus'],
        elapsed: tick(s.elapsed, s.frozen, COSTS.text),
        windowId: s.phase === 'desktop' ? 'phone' : s.windowId,
      });
    },
    noticeDeletes: (ids) => {
      const s = get();
      const fresh = ids.filter((id) => !s.noticedDeletes.includes(id));
      if (!fresh.length) return;
      set({
        noticedDeletes: [...s.noticedDeletes, ...fresh],
        toasts: [...s.toasts, ...fresh.map((id) => `OurSpace removed ${id}. The account was flagged inactive.`)],
      });
    },
    fireEvents: (ids) => {
      const s = get();
      const fresh = ids.filter((id) => !s.firedEvents.includes(id));
      if (!fresh.length) return;
      const dialogue = [...s.dialogue];
      const threads: string[] = [];
      for (const id of fresh) {
        const ev = CLOCK_TEXTS.find((e) => e.id === id);
        if (!ev) continue;
        threads.push(ev.thread);
        dialogue.push({ id: `c${bubble++}`, thread: ev.thread, from: 'them', text: ev.text });
      }
      set({
        firedEvents: [...s.firedEvents, ...fresh],
        dialogue,
        readThreads: s.readThreads.filter((id) => !threads.includes(id)),
      });
    },
    pushToast: (text) => set({ toasts: [...get().toasts, text] }),
    dismissToast: () => set({ toasts: get().toasts.slice(1) }),
    dismissPaywall: () => set({ paywall: false }),
    unlockGame: () => {
      useClock.getState().resume();
      set({ unlocked: true, devUnlocked: true, frozen: false, paywall: false });
    },
    applyShot: (shot) => {
      const s = get();
      const next: Partial<Data> = { paywall: false, frozen: false };
      if (shot === 'boot') next.phase = 'boot';
      if (shot === 'room') next.phase = 'room';
      if (shot === 'login') next.phase = 'login';
      if (shot === 'desktop') {
        next.phase = 'desktop';
        next.osIn = true;
        next.windowId = null;
      }
      if (shot === 'ourspace') {
        next.phase = 'desktop';
        next.osIn = true;
        next.spaceIn = true;
        next.windowId = 'voyager';
        next.voyagerUrl = 'http://www.ourspace.com/danirawrrr';
      }
      if (shot === 'bim') {
        next.phase = 'desktop';
        next.osIn = true;
        next.windowId = 'bim';
      }
      if (shot === 'phone') {
        next.phase = 'desktop';
        next.osIn = true;
        next.windowId = 'phone';
      }
      if (shot === 'paywall') {
        next.phase = 'desktop';
        next.osIn = true;
        next.spaceIn = true;
        next.windowId = 'voyager';
        next.voyagerUrl = 'http://www.ourspace.com/danirawrrr';
        next.paywall = true;
        next.frozen = true;
        next.discoveries = Array.from(new Set([...s.discoveries, 'saw-lil-rex', 'saw-last-login']));
        useClock.getState().pause();
      }
      if (shot === 'deleted') {
        next.phase = 'desktop';
        next.osIn = true;
        next.elapsed = 40;
        next.windowId = 'voyager';
        next.voyagerUrl = 'http://www.ourspace.com/tesslayouts';
        useClock.getState().set(START_ISO, 0, false);
        useClock.getState().advance(40);
      }
      set(next);
    },
    reset: () => {
      useClock.getState().set(START_ISO, 0, false);
      set({ ...blank() });
    },
  }),
  {
    version: 1,
    partialize: (s) => ({
      elapsed: s.elapsed,
      frozen: s.frozen,
      unlocked: s.unlocked,
      devUnlocked: s.devUnlocked,
      phase: s.phase,
      osIn: s.osIn,
      spaceIn: s.spaceIn,
      mailIn: s.mailIn,
      zipIn: s.zipIn,
      discoveries: s.discoveries,
      noticedDeletes: s.noticedDeletes,
      firedEvents: s.firedEvents,
      dialogue: s.dialogue,
      readThreads: s.readThreads,
      askedHints: s.askedHints,
      openedApps: s.openedApps,
      windowId: s.windowId,
      filesRoot: s.filesRoot,
      openFileId: s.openFileId,
      voyagerUrl: s.voyagerUrl,
      songId: s.songId,
      songOn: s.songOn,
      paywall: s.paywall,
    }),
  },
);
