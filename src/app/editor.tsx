import { Canvas, type SkImage, type SkTypefaceFontProvider } from '@shopify/react-native-skia';
import { Image } from 'expo-image';
import { ImageManipulator, SaveFormat } from 'expo-image-manipulator';
import * as ImagePicker from 'expo-image-picker';
import { router, useLocalSearchParams, usePreventRemove } from 'expo-router';
import { useEffect, useMemo, useRef, useState } from 'react';
import { ActivityIndicator, Alert, FlatList, Pressable, ScrollView, StyleSheet, View } from 'react-native';
import { GestureDetector, usePanGesture, usePinchGesture, useRotationGesture, useSimultaneousGestures, useTapGesture } from 'react-native-gesture-handler';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import {
  coverHole, DOC_W, docHeight, FILTERS, fitBody, hit, loadImage, move, placed, renderDoc, Scene, takesPhoto, textLayer, useArtFonts, useRedrawnCanvas,
  type Doc, type FilterId, type Layer, type Placed, type Writing,
} from '../components/artwork';
import { Button, Chips, goBack, Icon, IconButton, thud, tick, TopBar, Txt, type IconName } from '../components/ui';
import { WriteSheet } from '../components/write-sheet';
import { STICKERS, TEMPLATES, type Sticker, type StickerPack, type Template } from '../data/art';
import { fillLetter, LETTERS } from '../data/santa';
import { ALL_WISHES } from '../data/wishes';
import { save } from '../lib/saved';
import { useStore } from '../lib/store';
import { C, R } from '../theme';
import { TemplateArt } from './(tabs)/make';

type Panel = 'photo' | 'filter' | 'stickers' | 'design' | null;
const PACKS: { id: StickerPack; label: string }[] = [{ id: 'decor', label: 'Decorations' }, { id: 'words', label: 'Words' }, { id: 'dress', label: 'Dress up' }, { id: 'fun', label: 'Fun' }];
let counter = 0;

export default function EditorRoute() {
  const params = useLocalSearchParams<{ template: string; text?: string }>();
  const fonts = useArtFonts();
  const first = TEMPLATES.find((t) => t.id === params.template) ?? TEMPLATES[0];
  const [art, setArt] = useState<SkImage | null>(null);
  const [failed, setFailed] = useState(false);
  useEffect(() => { loadImage(first.src).then((i) => (i ? setArt(i) : setFailed(true)), () => setFailed(true)); }, [first]);
  if (failed) return <Center><Txt>This design could not be opened.</Txt><Button label="Go back" onPress={goBack} /></Center>;
  if (!art || !fonts) return <Center><ActivityIndicator color={C.red} accessibilityLabel="Opening the design" /></Center>;
  return <Editor first={first} firstArt={art} fonts={fonts} text={params.text} />;
}
const Center = ({ children }: { children: React.ReactNode }) => <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center', gap: 16, backgroundColor: C.page }}>{children}</View>;

function Editor({ first, firstArt, fonts, text }: { first: Template; firstArt: SkImage; fonts: SkTypefaceFontProvider; text?: string }) {
  const who = useStore();
  const { bottom } = useSafeAreaInsets();
  const [template, setTemplate] = useState(first);
  const [art, setArt] = useState(firstArt);
  const photoFirst = takesPhoto(template.kind);
  const letter = template.kind === 'letter';
  const [photo, setPhoto] = useState<Doc['photo']>(null);
  const [filter, setFilter] = useState<FilterId>('none');
  const [layers, setLayers] = useState<Layer[]>([]);
  const [writing, setWriting] = useState<Writing>({
    text: text ?? (letter ? fillLetter(LETTERS.toSanta, who) : 'With love from all of us'), font: 'Caveat', color: first.lightInk ? '#FFFFFF' : '#14213D',
  });
  const [activeId, setActiveId] = useState<string | null>(null);
  const [panel, setPanel] = useState<Panel>(null);
  const [pack, setPack] = useState<StickerPack>('decor');
  const [sheet, setSheet] = useState<'body' | { layer: Layer | null } | null>(null);
  const [dirty, setDirty] = useState(false);
  const [busy, setBusy] = useState(false);
  const [room, setRoom] = useState({ w: 0, h: 0 });
  const canvas = useRedrawnCanvas();

  const body = useMemo(() => (photoFirst || !writing.text ? null : { para: fitBody(writing, template, fonts), color: writing.color }), [writing, template, fonts, photoFirst]);
  const doc: Doc = { template, art, photo: photoFirst ? photo : null, filter, body, layers };
  const ratio = docHeight(template.kind) / DOC_W;
  const width = Math.floor(Math.min(room.w, room.h / ratio));
  const k = width / DOC_W;
  const active = layers.find((l) => l.id === activeId) ?? null;

  usePreventRemove(dirty && !busy, () => {
    Alert.alert('Leave without saving?', 'Your changes will be lost.', [
      { text: 'Keep editing', style: 'cancel' },
      { text: 'Leave', style: 'destructive', onPress: () => { setDirty(false); setTimeout(goBack, 0); } },
    ]);
  });

  // ---- gestures. They all run on the JS side and only nudge shared values, so React stays out of the way.
  const latest = useRef({ layers, active, photo: doc.photo, k });
  useEffect(() => { latest.current = { layers, active, photo: doc.photo, k }; });
  const target = (): Placed | null => latest.current.active?.at ?? latest.current.photo?.at ?? null;
  const under = (x: number, y: number) => hit(latest.current.layers, x / latest.current.k, y / latest.current.k);
  const choose = (l: Layer | null) => { setActiveId(l?.id ?? null); if (l) { setPanel(null); tick(); } };
  const pan = usePanGesture({
    runOnJS: true, minDistance: 4,
    onBegin: (e) => { const l = under(e.x, e.y); if (l && l.id !== latest.current.active?.id) { latest.current.active = l; choose(l); } },
    onUpdate: (e) => { const t = target(); if (t) move(t, { x: t.now.x + e.changeX / latest.current.k, y: t.now.y + e.changeY / latest.current.k }); },
    onDeactivate: () => setDirty(true),
  });
  const pinch = usePinchGesture({ runOnJS: true, onUpdate: (e) => zoom(e.scaleChange), onDeactivate: () => setDirty(true) });
  const turn = useRotationGesture({ runOnJS: true, onUpdate: (e) => rotate(e.rotationChange), onDeactivate: () => setDirty(true) });
  const tap = useTapGesture({
    runOnJS: true,
    onActivate: (e) => { const l = under(e.x, e.y); if (l) choose(l); else if (latest.current.active) choose(null); else if (photoFirst && !photo) pickPhoto(); else if (!photoFirst) setSheet('body'); },
  });
  const gestures = useSimultaneousGestures(pan, pinch, turn, tap);

  function zoom(by: number) { const t = target(); if (t) move(t, { s: Math.min(12, Math.max(0.04, t.now.s * by)) }); }
  function rotate(by: number) { const t = target(); if (t) move(t, { r: t.now.r + by }); }
  function flip() { const t = target(); if (t) move(t, { f: t.now.f === 1 ? -1 : 1 }); }
  function nudge(x: number, y: number) { const t = target(); if (t) move(t, { x: t.now.x + x, y: t.now.y + y }); }
  const changed = (fn: () => void) => { tick(); fn(); setDirty(true); };

  // ---- adding things
  const addLayer = (l: Layer) => { setLayers((all) => [...all, l]); setActiveId(l.id); setDirty(true); };
  const spot = () => placed({ x: DOC_W / 2 + ((counter % 3) - 1) * 40, y: docHeight(template.kind) / 2 + ((counter % 3) - 1) * 40, s: 1, r: 0, f: 1 });

  async function pickPhoto(camera = false) {
    try {
      if (camera && !(await ImagePicker.requestCameraPermissionsAsync()).granted) {
        Alert.alert('The camera is switched off', 'Allow the camera for Sleigh Post in your phone’s settings, or choose a photo instead.');
        return;
      }
      const shot = await (camera ? ImagePicker.launchCameraAsync({ mediaTypes: ['images'] }) : ImagePicker.launchImageLibraryAsync({ mediaTypes: ['images'] }));
      if (shot.canceled) return;
      const a = shot.assets[0];
      // Re-encoding turns sideways photos upright and keeps very large ones from filling the memory.
      const job = ImageManipulator.manipulate(a.uri);
      if (Math.max(a.width, a.height) > 1800) job.resize(a.width > a.height ? { width: 1800 } : { height: 1800 });
      const small = await (await job.renderAsync()).saveAsync({ format: SaveFormat.JPEG, compress: 0.92 });
      const image = await loadImage(small.uri);
      if (!image) throw new Error('unreadable');
      if (photoFirst) {
        setPhoto({ image, at: placed(coverHole(image, template)) });
        setActiveId(null); setPanel('photo'); setDirty(true);
      } else {
        const s = 260 / Math.max(image.width(), image.height());
        addLayer({ kind: 'image', snapshot: true, id: `p${++counter}`, image, w: image.width() * s, h: image.height() * s, at: spot() });
      }
    } catch {
      Alert.alert('That photo did not open', 'Please try a different one.');
    }
  }

  async function addSticker(st: Sticker) {
    const image = await loadImage(st.src);
    if (!image) return;
    const s = 240 / Math.max(st.w, st.h);
    addLayer({ kind: 'image', id: `s${++counter}`, image, w: st.w * s, h: st.h * s, at: spot() });
    setPanel(null); thud();
  }

  async function changeDesign(t: Template) {
    const next = await loadImage(t.src);
    if (!next) return;
    setArt(next); setTemplate(t); setDirty(true);
    if (photo) move(photo.at, coverHole(photo.image, t));
    setWriting((w) => (w.color === '#FFFFFF' || w.color === '#14213D' ? { ...w, color: t.lightInk ? '#FFFFFF' : '#14213D' } : w));
  }

  function finishWriting(w: Writing) {
    if (sheet === 'body') setWriting(w);
    else if (sheet) {
      const old = sheet.layer;
      if (!w.text.trim()) { if (old) setLayers((all) => all.filter((l) => l.id !== old.id)); }
      else if (old) setLayers((all) => all.map((l) => (l.id === old.id ? textLayer(w, old.at, old.id, fonts) : l)));
      else addLayer(textLayer(w, spot(), `t${++counter}`, fonts));
    }
    setDirty(true); setSheet(null);
  }

  async function finish() {
    if (photoFirst && !photo) { Alert.alert('Add a photo first', 'This design has an opening for one.', [{ text: 'Not now', style: 'cancel' }, { text: 'Choose a photo', onPress: () => pickPhoto() }]); return; }
    setBusy(true);
    try {
      const name = await save(await renderDoc(doc), template.kind);
      setDirty(false);
      router.replace({ pathname: '/view', params: { name, fresh: '1' } });
    } catch {
      setBusy(false);
      Alert.alert('The card was not saved', 'Your phone may be out of space. Nothing on the card has been lost, so you can try again.');
    }
  }

  const tools: { id: string; icon: IconName; label: string; on?: boolean; go: () => void }[] = [
    photoFirst
      ? { id: 'photo', icon: 'photo', label: 'Photo', on: panel === 'photo', go: () => (photo ? setPanel(panel === 'photo' ? null : 'photo') : pickPhoto()) }
      : { id: 'message', icon: 'pencil', label: letter ? 'Letter' : 'Message', go: () => setSheet('body') },
    ...(photoFirst ? [] : [{ id: 'photo', icon: 'photo-plus' as const, label: 'Photo', go: () => pickPhoto() }]),
    { id: 'filter', icon: 'color-filter', label: 'Filter', on: panel === 'filter', go: () => setPanel(panel === 'filter' ? null : 'filter') },
    { id: 'stickers', icon: 'sticker', label: 'Stickers', on: panel === 'stickers', go: () => setPanel(panel === 'stickers' ? null : 'stickers') },
    { id: 'text', icon: 'typography', label: 'Text', go: () => setSheet({ layer: null }) },
    { id: 'design', icon: 'cards', label: 'Design', on: panel === 'design', go: () => setPanel(panel === 'design' ? null : 'design') },
  ];
  // A filter needs a photo to work on.
  const shown = tools.filter((t) => t.id !== 'filter' || doc.photo || layers.some((l) => l.kind === 'image' && l.snapshot));

  return (
    <View style={{ flex: 1, backgroundColor: C.page }}>
      <TopBar title={letter ? 'Letter' : photoFirst ? 'Photo card' : 'Card'} right={<Button label={busy ? 'Saving' : 'Save'} disabled={busy} onPress={finish} style={{ marginRight: 12 }} />} />
      <View style={{ flex: 1, margin: 16 }} onLayout={(e) => setRoom({ w: e.nativeEvent.layout.width, h: e.nativeEvent.layout.height })}>
        {width > 0 && (
          <View style={{ width, height: Math.round(width * ratio), alignSelf: 'center', marginVertical: 'auto', backgroundColor: C.card }}>
            <GestureDetector gesture={gestures}>
              <View style={{ flex: 1 }} collapsable={false} accessible accessibilityLabel={active ? 'Your card. A decoration is selected' : 'Your card'}
                accessibilityActions={[{ name: 'l', label: 'Move left' }, { name: 'r', label: 'Move right' }, { name: 'u', label: 'Move up' }, { name: 'd', label: 'Move down' }]}
                onAccessibilityAction={({ nativeEvent: { actionName: a } }) => nudge(a === 'l' ? -20 : a === 'r' ? 20 : 0, a === 'u' ? -20 : a === 'd' ? 20 : 0)}>
                <Canvas opaque ref={canvas} style={{ flex: 1 }} pointerEvents="none"><Scene doc={doc} width={width} live activeId={activeId} /></Canvas>
              </View>
            </GestureDetector>
            {photoFirst && !photo && (
              <View pointerEvents="none" style={{ position: 'absolute', left: template.box[0] * width, top: template.box[1] * width * ratio, width: template.box[2] * width, height: template.box[3] * width * ratio, alignItems: 'center', justifyContent: 'center' }}>
                <View style={s.add}><Icon name="photo-plus" color={C.onRed} /></View>
              </View>
            )}
          </View>
        )}
      </View>

      {active ? (
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={s.strip} contentContainerStyle={s.stripIn}>
          {active.kind === 'text' && <IconButton name="pencil" label="Edit text" onPress={() => setSheet({ layer: active })} />}
          <IconButton name="zoom-out" label="Smaller" onPress={() => changed(() => zoom(0.88))} />
          <IconButton name="zoom-in" label="Larger" onPress={() => changed(() => zoom(1.14))} />
          <IconButton name="rotate" label="Turn left" onPress={() => changed(() => rotate(-Math.PI / 24))} />
          <IconButton name="rotate-clockwise" label="Turn right" onPress={() => changed(() => rotate(Math.PI / 24))} />
          {active.kind === 'image' && <IconButton name="flip-horizontal" label="Mirror" onPress={() => changed(flip)} />}
          <IconButton name="stack-front" label="Bring to front" onPress={() => changed(() => setLayers((all) => [...all.filter((l) => l !== active), active]))} />
          <IconButton name="trash" label="Remove" color={C.red} onPress={() => changed(() => { setLayers((all) => all.filter((l) => l !== active)); setActiveId(null); })} />
          <IconButton name="check" label="Done with this" onPress={() => choose(null)} />
        </ScrollView>
      ) : panel === 'photo' && photo ? (
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={s.strip} contentContainerStyle={s.stripIn}>
          <IconButton name="photo" label="Choose another photo" onPress={() => pickPhoto()} />
          <IconButton name="camera" label="Take a photo" onPress={() => pickPhoto(true)} />
          <IconButton name="zoom-out" label="Smaller" onPress={() => changed(() => zoom(0.92))} />
          <IconButton name="zoom-in" label="Larger" onPress={() => changed(() => zoom(1.08))} />
          <IconButton name="rotate" label="Turn left" onPress={() => changed(() => rotate(-Math.PI / 36))} />
          <IconButton name="rotate-clockwise" label="Turn right" onPress={() => changed(() => rotate(Math.PI / 36))} />
          <IconButton name="flip-horizontal" label="Mirror" onPress={() => changed(flip)} />
        </ScrollView>
      ) : panel === 'filter' ? (
        <View style={s.strip}><Chips options={FILTERS} value={filter} onChange={(f) => { setFilter(f); setDirty(true); }} /></View>
      ) : panel === 'stickers' ? (
        <View style={{ height: 264 }}>
          <Chips options={PACKS} value={pack} onChange={setPack} />
          <FlatList key={pack} data={STICKERS.filter((x) => x.pack === pack)} keyExtractor={(x) => x.id} numColumns={4} initialNumToRender={12} style={{ marginTop: 8 }} contentContainerStyle={{ gap: 8, paddingHorizontal: 16, paddingBottom: 12 }} columnWrapperStyle={{ gap: 8 }}
            renderItem={({ item, index }) => (
              <Pressable accessibilityRole="button" accessibilityLabel={`${PACKS.find((p) => p.id === pack)!.label} sticker ${index + 1}`} onPress={() => addSticker(item)}
                style={({ pressed }) => [s.sticker, pressed && { opacity: 0.6 }]}>
                <Image source={item.src} style={{ flex: 1 }} contentFit="contain" recyclingKey={item.id} />
              </Pressable>
            )} />
        </View>
      ) : panel === 'design' ? (
        <FlatList horizontal style={{ flexGrow: 0, flexShrink: 0 }} showsHorizontalScrollIndicator={false} data={TEMPLATES.filter((t) => t.kind === template.kind)} keyExtractor={(t) => t.id} contentContainerStyle={{ gap: 8, paddingHorizontal: 16, paddingBottom: 8 }}
          renderItem={({ item, index }) => (
            <Pressable accessibilityRole="button" accessibilityLabel={`Design ${index + 1}`} accessibilityState={{ selected: item.id === template.id }} onPress={() => { tick(); changeDesign(item); }}
              style={{ width: 72, height: letter ? 120 : 94, borderRadius: 6, overflow: 'hidden', borderWidth: 2, borderColor: item.id === template.id ? C.red : 'transparent' }}>
              <TemplateArt t={item} />
            </Pressable>
          )} />
      ) : null}

      <View style={[s.tools, { paddingBottom: bottom + 4 }]}>
        {shown.map((t) => (
          <Pressable key={t.id} accessibilityRole="button" accessibilityState={{ selected: t.on }} onPress={() => { setActiveId(null); t.go(); }} style={({ pressed }) => [s.tool, pressed && { opacity: 0.6 }]}>
            <Icon name={t.icon} color={t.on ? C.red : C.ink} />
            <Txt v="small" maxFontSizeMultiplier={1.2} style={{ fontSize: 12, lineHeight: 16 }} color={t.on ? C.red : C.ink2}>{t.label}</Txt>
          </Pressable>
        ))}
      </View>

      {sheet && (
        <WriteSheet max={sheet === 'body' && letter ? 900 : 240} title={sheet === 'body' ? (letter ? 'Your letter' : 'Your message') : 'Text'} onClose={() => setSheet(null)} onDone={finishWriting}
          initial={sheet === 'body' ? writing : sheet.layer?.kind === 'text' ? { text: sheet.layer.text, font: sheet.layer.font, color: sheet.layer.color } : { text: '', font: 'Lobster', color: '#FFFFFF' }}
          ideas={sheet === 'body' && letter ? [{ label: 'A letter to Santa', text: fillLetter(LETTERS.toSanta, who) }, { label: 'A reply from Santa', text: fillLetter(LETTERS.fromSanta, who) }]
            : ALL_WISHES.slice(0, 12).map((t) => ({ label: t, text: t }))} />
      )}
      {busy && <View style={s.busy}><ActivityIndicator size="large" color={C.red} accessibilityLabel="Saving" /></View>}
    </View>
  );
}

const s = StyleSheet.create({
  add: { width: 48, height: 48, borderRadius: 24, backgroundColor: C.red, alignItems: 'center', justifyContent: 'center' },
  strip: { flexGrow: 0, flexShrink: 0, paddingVertical: 4 },
  stripIn: { flexGrow: 1, justifyContent: 'center', paddingHorizontal: 8 },
  // Dark enough for white stickers, light enough for black ones.
  sticker: { flex: 1 / 4, height: 80, padding: 8, borderRadius: R.control, backgroundColor: '#B4C3D3' },
  tools: { flexDirection: 'row', backgroundColor: C.card, borderTopWidth: 1, borderTopColor: C.line, paddingHorizontal: 4 },
  tool: { flex: 1, minHeight: 60, alignItems: 'center', justifyContent: 'center', gap: 4 },
  busy: { ...StyleSheet.absoluteFill, backgroundColor: 'rgba(243,246,249,0.7)', alignItems: 'center', justifyContent: 'center' },
});
