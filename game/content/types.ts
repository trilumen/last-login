export type Camera = 'digicam' | 'razr' | 'webcam' | 'disposable-scan' | 'photobooth';
export type Quirk = 'motion-blur' | 'tilt' | 'thumb' | 'no-stamp' | 'missed-focus' | 'underexposed';

export interface Shot {
  id: string;
  art: string;
  caption?: string;
  camera: Camera;
  /** Orange date stamp. Omitted when the quirk list includes no-stamp. */
  stamp?: string;
  quirks?: Quirk[];
}

export interface Comment {
  id: string;
  authorId: string;
  when: string;
  text: string;
}

export interface Post {
  id: string;
  when: string;
  title: string;
  body: string;
}

/** basic = the white/blue stock profile. html = a custom theme on the same table. */
export type ProfileStyle = 'basic' | 'html';
export type HtmlTheme = 'stars' | 'checker' | 'leopard' | 'nib' | 'teal';

export interface Layout {
  bg: string;
  tile: string;
  accent: string;
  text: string;
  link: string;
  credit?: string;
  glitter?: boolean;
  /** Omitted means the stock blue-and-white profile. */
  style?: ProfileStyle;
  theme?: HtmlTheme;
  /** html profiles can swap the 8 contact links for a drawn image map. */
  contact?: 'icons' | 'bat-heart';
}

export interface BandInfo {
  members: string;
  songs: { title: string; note: string }[];
  flyerArt?: string;
  show?: string;
}

export interface Profile {
  id: string;
  display: string;
  headline: string;
  /** Short name for "X is in your extended network". */
  shortName?: string;
  mood?: string;
  sex?: string;
  age?: string;
  location: string;
  friendCount?: number;
  school?: string;
  hometown?: string;
  music?: string;
  songAvailable?: boolean;
  wavampId?: string;
  about: string;
  who?: string;
  interests?: string;
  heroes?: string;
  layout: Layout;
  top8?: string[];
  comments: Comment[];
  blogs?: Post[];
  bulletins?: Post[];
  photos: Shot[];
  band?: BandInfo;
  /** Story-critical pages are never removed, so the run cannot softlock. */
  critical: boolean;
  /**
   * Story minutes after boot when OurSpace deletes this account.
   * Omit to keep it for the whole run. 0 means it is already gone when Owen sits down.
   */
  deletesAtMinute?: number;
}
