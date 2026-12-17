/** Sleigh Post tokens. World: a North Pole post office. Cold paper, navy ink, one post-box red. */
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

export const F = {
  display: 'BricolageGrotesque_600SemiBold',
  body: 'Figtree_400Regular',
  medium: 'Figtree_500Medium',
  strong: 'Figtree_600SemiBold',
  hand: 'Caveat',
} as const;

export const R = { control: 10, card: 16, panel: 20 } as const;
export const GUTTER = 20;
/** Content never gets wider than this on tablets. */
export const MAX_W = 640;
