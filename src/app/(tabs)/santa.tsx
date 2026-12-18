import { Image } from 'expo-image';
import { router } from 'expo-router';
import { StyleSheet, View } from 'react-native';
import { Button, Row, TabPage, Txt } from '../../components/ui';
import { STICKERS, TEMPLATES } from '../../data/art';
import { cancelCall } from '../../lib/calls';
import { clock, T } from '../../lib/lang';
import { useStore } from '../../lib/store';
import { C, R } from '../../theme';

export default function Santa() {
  const { call: waiting } = useStore();
  return (
    <TabPage title={T.tabs.santa}>
      <View style={s.panel}>
        <Image source={require('../../../assets/art/santa.webp')} style={s.portrait} contentFit="contain" accessibilityLabel={T.santa} />
        <View style={{ padding: 20, paddingRight: 136, gap: 4 }}>
          <Txt v="title" color={C.onNight}>{waiting ? T.santaTab.willRing : T.santaTab.hasPhone}</Txt>
          <Txt v="small" color={C.onNight2}>
            {waiting ? T.santaTab.willRingNote(clock(waiting.at)) : T.santaTab.hasPhoneNote}
          </Txt>
        </View>
        {waiting ? (
          <Button label={T.santaTab.cancel} icon="phone-off" tone="night" style={{ margin: 20, marginTop: 0 }} onPress={cancelCall} />
        ) : (
          <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 12, padding: 20, paddingTop: 0 }}>
            <Button label={T.santaTab.voice} icon="phone" style={{ flexGrow: 1 /* long words, as in German, get a row each */ }} onPress={() => router.push('/call')} />
            <Button label={T.santaTab.video} icon="video" tone="night" style={{ flexGrow: 1 }} onPress={() => router.push({ pathname: '/call', params: { video: '1' } })} />
          </View>
        )}
      </View>
      <View style={{ marginTop: 12 }}>
        <Row art={<Art src={STICKERS.find((x) => x.id === 'fun-13')!.src} />} title={T.santaTab.chat} note={T.santaTab.chatNote} onPress={() => router.push('/chat')} />
        <Row art={<Art src={require('../../../assets/art/santa-pin.webp')} />} title={T.santaTab.sleigh} note={T.santaTab.sleighNote} onPress={() => router.push('/tracker')} />
        <Row art={<Art src={TEMPLATES.find((t) => t.id === 'letter-18')!.src} />} title={T.santaTab.list} note={T.santaTab.listNote} onPress={() => router.push('/nice-list')} last />
      </View>
    </TabPage>
  );
}

const Art = ({ src }: { src: number }) => <Image source={src} style={{ width: 60, height: 60 }} contentFit="contain" />;

const s = StyleSheet.create({
  panel: { backgroundColor: C.night, borderRadius: R.panel, overflow: 'hidden', minHeight: 200, justifyContent: 'flex-end' },
  portrait: { position: 'absolute', right: 8, top: 12, width: 124, height: 124 },
});
