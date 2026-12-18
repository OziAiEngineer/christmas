import { LANG } from './lib/lang';

/** Design tokens. World: a North Pole post office. Cold paper, navy ink, one post-box red. */
export const C = {
  page: '#F3F6F9',
  card: '#FFFFFF',
  raised: '#E8EDF3',
  line: 'rgba(20,33,61,0.10)',
  ink: '#14213D',
  ink2: '#46536B',
  muted: '#5F6C84',
  red: '#C4281F',
  redDown: '#A51F18',
  onRed: '#FFFFFF',
  good: '#1C7A4B',
  // night rooms: the tracker and the phone call
  night: '#0D1730',
  nightRaised: '#1A2747',
  nightLine: 'rgba(233,239,250,0.12)',
  onNight: '#E9EFFA',
  onNight2: '#A9B6CF',
  lamp: '#F4C95D',
} as const;

// The brand fonts have Latin letters only. Other scripts use the device's font, where the weight has to be asked for.
const face = (fontFamily: string, fontWeight: '400' | '500' | '600') => (LANG.system ? { fontWeight } : { fontFamily });
export const F = {
  display: face('BricolageGrotesque_600SemiBold', '600'),
  body: face('Figtree_400Regular', '400'),
  medium: face('Figtree_500Medium', '500'),
  strong: face('Figtree_600SemiBold', '600'),
  hand: { fontFamily: 'Caveat' },
};

export const R = { control: 10, card: 16, panel: 20 } as const;
export const GUTTER = 20;
/** Content never gets wider than this on tablets. */
export const MAX_W = 640;
