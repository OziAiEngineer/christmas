/**
 * One drawing for both the screen and the saved file. The editor shows <Scene live>, and renderDoc()
 * draws the same <Scene> again at full size, so what you see is what gets saved.
 * Coordinates are in "doc units": every design is 600 wide.
 */
import {
  ColorMatrix, drawAsImage, FilterMode, Group, Image, ImageFormat, loadData, MipmapMode, Paragraph, Rect, Skia, TextAlign, TextDirection, useCanvasRef, useFonts,
  type DataSourceParam, type SkImage, type SkParagraph, type SkTypefaceFontProvider,
} from '@shopify/react-native-skia';
import { useEffect, type ReactNode } from 'react';
import { makeMutable, useDerivedValue, type SharedValue } from 'react-native-reanimated';
import { type Template, type TemplateKind } from '../data/art';
import { T } from '../lib/lang';
import { isRtl } from '../lib/words';
import { C } from '../theme';

export const DOC_W = 600;
export const docHeight = (k: TemplateKind) => (k === 'letter' ? (DOC_W * 1920) / 1080 : 800);
export const takesPhoto = (k: TemplateKind) => k === 'frame' || k === 'face' || k === 'border';

export const ART_FONTS = [
  { id: 'Caveat', label: 'Caveat' }, { id: 'Lobster', label: 'Lobster' }, { id: 'MarckScript', label: 'Marck Script' }, { id: 'Oregano', label: 'Oregano' },
  { id: 'Almendra', label: 'Almendra' }, { id: 'Amaranth', label: 'Amaranth' }, { id: 'CevicheOne', label: 'Ceviche' },
  { id: 'AlegreyaSansSC', label: 'Alegreya' }, { id: 'LibreBaskerville', label: 'Baskerville' },
] as const;
export type FontId = (typeof ART_FONTS)[number]['id'];
export const FONT_FILES = {
  Caveat: require('../../assets/fonts/Caveat.ttf'), Lobster: require('../../assets/fonts/Lobster.ttf'), MarckScript: require('../../assets/fonts/MarckScript.ttf'),
  Oregano: require('../../assets/fonts/Oregano.ttf'), Almendra: require('../../assets/fonts/Almendra.ttf'), Amaranth: require('../../assets/fonts/Amaranth.ttf'),
  CevicheOne: require('../../assets/fonts/CevicheOne.ttf'), AlegreyaSansSC: require('../../assets/fonts/AlegreyaSansSC.ttf'),
  LibreBaskerville: require('../../assets/fonts/LibreBaskerville.ttf'),
};
const SKIA_FONTS = Object.fromEntries(Object.entries(FONT_FILES).map(([k, v]) => [k, [v]]));
export const useArtFonts = () => useFonts(SKIA_FONTS);

export const INKS = [
  { id: '#14213D', label: T.sheet.inks.navy }, { id: '#FFFFFF', label: T.sheet.inks.white }, { id: '#C4281F', label: T.sheet.inks.red }, { id: '#1C6B45', label: T.sheet.inks.green },
  { id: '#B98219', label: T.sheet.inks.gold }, { id: '#2E6FA8', label: T.sheet.inks.blue }, { id: '#6B4226', label: T.sheet.inks.brown },
];

// Colour matrices, row by row: red, green, blue, alpha.
export const FILTERS = [
  { id: 'none', label: T.editor.filters.none, m: null },
  { id: 'fire', label: T.editor.filters.fire, m: [1.12, 0.06, 0, 0, 0.02, 0.02, 1.02, 0, 0, 0.01, 0, 0.02, 0.84, 0, 0, 0, 0, 0, 1, 0] },
  { id: 'frost', label: T.editor.filters.frost, m: [0.92, 0, 0.02, 0, 0.02, 0, 1, 0.04, 0, 0.02, 0, 0.04, 1.14, 0, 0.03, 0, 0, 0, 1, 0] },
  { id: 'rosy', label: T.editor.filters.rosy, m: [1.08, 0.04, 0.02, 0, 0.03, 0.02, 0.98, 0, 0, 0.01, 0.04, 0, 1, 0, 0.02, 0, 0, 0, 1, 0] },
  { id: 'album', label: T.editor.filters.album, m: [0.86, 0.1, 0.04, 0, 0.07, 0.06, 0.82, 0.04, 0, 0.06, 0.05, 0.08, 0.7, 0, 0.07, 0, 0, 0, 1, 0] },
  { id: 'cocoa', label: T.editor.filters.cocoa, m: [0.39, 0.77, 0.19, 0, 0, 0.35, 0.69, 0.17, 0, 0, 0.27, 0.53, 0.13, 0, 0, 0, 0, 0, 1, 0] },
  { id: 'coal', label: T.editor.filters.coal, m: [0.25, 0.85, 0.1, 0, -0.06, 0.25, 0.85, 0.1, 0, -0.06, 0.25, 0.85, 0.1, 0, -0.06, 0, 0, 0, 1, 0] },
  { id: 'bright', label: T.editor.filters.bright, m: [1.22, -0.06, -0.02, 0, 0.02, -0.04, 1.2, -0.02, 0, 0.02, -0.04, -0.06, 1.24, 0, 0.02, 0, 0, 0, 1, 0] },
] as const;
export type FilterId = (typeof FILTERS)[number]['id'];

/** Where something sits: centre, scale, rotation in radians, mirrored or not. */
export type Spot = { x: number; y: number; s: number; r: number; f: 1 | -1 };
/** `now` is for the JS side (hit tests, saving), `t` drives the canvas without re-rendering React. */
export type Placed = { now: Spot; t: SharedValue<Spot> };
export const placed = (now: Spot): Placed => ({ now, t: makeMutable(now) });
export const move = (p: Placed, change: Partial<Spot>) => {
  p.now = { ...p.now, ...change };
  p.t.value = p.now;
};

export type Writing = { text: string; font: FontId; color: string };
export type Layer = { id: string; at: Placed; w: number; h: number } & (
  | { kind: 'image'; image: SkImage; snapshot?: boolean }
  | ({ kind: 'text'; para: SkParagraph } & Writing)
);
export type Doc = {
  template: Template;
  art: SkImage;
  photo: { image: SkImage; at: Placed } | null;
  filter: FilterId;
  body: { para: SkParagraph; color: string } | null;
  layers: Layer[];
};

/**
 * Now and then Android shows only the top part of a frame, and a still picture would stay cut off. So draw it once more.
 * ponytail: a workaround, the cause is not known (seen on the emulator, 1 opening in 6). Remove it if Skia fixes this.
 * The canvas also needs a parent with `overflow: 'hidden'`: on Android 11 and older, an unclipped one wipes the title bar and
 * everything else drawn before it to black.
 */
export function useRedrawnCanvas() {
  const canvas = useCanvasRef();
  useEffect(() => { const t = setTimeout(() => canvas.current?.redraw(), 250); return () => clearTimeout(t); });
  return canvas;
}

export const loadImage = (src: DataSourceParam) => loadData(src, (d) => Skia.Image.MakeImageFromEncoded(d));

const TEXT_W = 540;
function paragraph(w: Writing, size: number, align: TextAlign, width: number, fonts: SkTypefaceFontProvider) {
  const p = Skia.ParagraphBuilder.Make({ textAlign: align, textDirection: isRtl(w.text) ? TextDirection.RTL : TextDirection.LTR }, fonts)
    .pushStyle({ fontFamilies: [w.font], fontSize: size, color: Skia.Color(w.color), heightMultiplier: 1.2 })
    .addText(w.text)
    .build();
  p.layout(width);
  return p;
}

/** Free text the user drags around. */
export function textLayer(w: Writing, at: Placed, id: string, fonts: SkTypefaceFontProvider): Layer {
  const para = paragraph(w, 60, TextAlign.Center, TEXT_W, fonts);
  return { kind: 'text', id, at, ...w, para, w: para.getLongestLine(), h: para.getHeight() };
}

/** The message on a card or letter: the largest size that fits the writing area without splitting a word. */
export function fitBody(w: Writing, t: Template, fonts: SkTypefaceFontProvider) {
  const width = t.box[2] * DOC_W, room = t.box[3] * docHeight(t.kind);
  const letter = t.kind === 'letter';
  for (let size = letter ? 34 : 56; ; size -= 2) {
    const para = paragraph(w, size, letter ? TextAlign.Start : TextAlign.Center, width, fonts);
    if ((para.getHeight() <= room && para.getMinIntrinsicWidth() <= width) || size <= 12) return para;
  }
}

/** Fill the opening with the photo, centred. */
export function coverHole(image: SkImage, t: Template): Spot {
  const [x, y, w, h] = t.box;
  const W = w * DOC_W, H = h * docHeight(t.kind);
  return { x: x * DOC_W + W / 2, y: y * docHeight(t.kind) + H / 2, s: Math.max(W / image.width(), H / image.height()), r: 0, f: 1 };
}

const matrix = (p: Spot) => {
  'worklet';
  return [{ translateX: p.x }, { translateY: p.y }, { rotate: p.r }, { scaleX: p.s * p.f }, { scaleY: p.s }];
};
function LiveGroup({ t, children }: { t: SharedValue<Spot>; children: ReactNode }) {
  const transform = useDerivedValue(() => matrix(t.value), [t]);
  return <Group transform={transform}>{children}</Group>;
}
const At = ({ at, live, children }: { at: Placed; live: boolean; children: ReactNode }) =>
  live ? <LiveGroup t={at.t}>{children}</LiveGroup> : <Group transform={matrix(at.now)}>{children}</Group>;

const SMOOTH = { filter: FilterMode.Linear, mipmap: MipmapMode.Linear };
const Centred = ({ image, w, h, children }: { image: SkImage; w: number; h: number; children?: ReactNode }) => (
  <Image image={image} x={-w / 2} y={-h / 2} width={w} height={h} fit="fill" sampling={SMOOTH}>{children}</Image>
);

export function Scene({ doc, width, live = false, activeId }: { doc: Doc; width: number; live?: boolean; activeId?: string | null }) {
  const H = docHeight(doc.template.kind);
  const m = FILTERS.find((f) => f.id === doc.filter)?.m;
  const [bx, by, bw, bh] = doc.template.box;
  const slack = doc.body && doc.template.kind !== 'letter' ? (bh * H - doc.body.para.getHeight()) / 2 : 0;
  return (
    <Group transform={[{ scale: width / DOC_W }]}>
      <Rect x={0} y={0} width={DOC_W} height={H + 2} color="#D3DDE8" />{/* +2: the canvas height is rounded to whole pixels */}
      {doc.photo && (
        <At at={doc.photo.at} live={live}>
          <Centred image={doc.photo.image} w={doc.photo.image.width()} h={doc.photo.image.height()}>{m ? <ColorMatrix matrix={[...m]} /> : null}</Centred>
        </At>
      )}
      <Image image={doc.art} x={0} y={0} width={DOC_W} height={H} fit="fill" sampling={SMOOTH} />
      {doc.body && <Paragraph paragraph={doc.body.para} x={bx * DOC_W} y={by * H + Math.max(0, slack)} width={bw * DOC_W} />}
      {doc.layers.map((l) => (
        <At key={l.id} at={l.at} live={live}>
          {l.kind === 'text' ? (
            <Paragraph paragraph={l.para} x={-TEXT_W / 2} y={-l.h / 2} width={TEXT_W} />
          ) : (
            <>
              {l.snapshot && <Rect x={-l.w / 2 - 12} y={-l.h / 2 - 12} width={l.w + 24} height={l.h + 24} color="#FFFFFF" />}
              <Centred image={l.image} w={l.w} h={l.h}>{l.snapshot && m ? <ColorMatrix matrix={[...m]} /> : null}</Centred>
            </>
          )}
          {live && l.id === activeId && (
            <Rect x={-l.w / 2 - 14} y={-l.h / 2 - 14} width={l.w + 28} height={l.h + 28} style="stroke" strokeWidth={3} color={C.red} />
          )}
        </At>
      ))}
    </Group>
  );
}

/** Topmost layer under a point, in doc units. */
export function hit(layers: Layer[], x: number, y: number): Layer | null {
  for (let i = layers.length - 1; i >= 0; i--) {
    const l = layers[i], { now: p } = l.at;
    const dx = x - p.x, dy = y - p.y, cos = Math.cos(-p.r), sin = Math.sin(-p.r);
    // Small stickers still get a finger-sized target.
    const halfW = Math.max((l.w * p.s) / 2, 36), halfH = Math.max((l.h * p.s) / 2, 36);
    if (Math.abs(dx * cos - dy * sin) <= halfW && Math.abs(dx * sin + dy * cos) <= halfH) return l;
  }
  return null;
}

/** 1200 x 1600 for cards and frames, 1080 x 1920 for letters and wallpapers. */
export async function renderDoc(doc: Doc): Promise<Uint8Array> {
  const letter = doc.template.kind === 'letter';
  const width = letter ? 1080 : 1200, height = letter ? 1920 : 1600;
  const image = await drawAsImage(<Scene doc={doc} width={width} />, { width, height });
  if (!image) throw new Error('The picture could not be drawn');
  return image.encodeToBytes(ImageFormat.JPEG, 92);
}
