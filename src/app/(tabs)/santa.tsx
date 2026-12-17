import { Image } from 'expo-image';
import { router } from 'expo-router';
import { StyleSheet, View } from 'react-native';
import { Button, Row, TabPage, Txt } from '../../components/ui';
import { STICKERS, TEMPLATES } from '../../data/art';
import { cancelCall } from '../../lib/calls';
import { useStore } from '../../lib/store';
import { C, R } from '../../theme';

export default function Santa() {
  const { call: waiting } = useStore();
  return (
    <TabPage title="Santa">
      <View style={s.panel}>
        <Image source={require('../../../assets/art/santa.webp')} style={s.portrait} contentFit="contain" accessibilityLabel="Santa" />
        <View style={{ padding: 20, paddingRight: 136, gap: 4 }}>
          <Txt v="title" color={C.onNight}>{waiting ? 'Santa is going to ring' : 'Santa has a phone'}</Txt>
          <Txt v="small" color={C.onNight2}>
            {waiting ? `At ${new Date(waiting.at).toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' })}. Keep the app open and he will be right on time.` : 'He says your child’s name and talks about what you choose'}
          </Txt>
        </View>
        {waiting ? (
          <Button label="Cancel the call" icon="phone-off" tone="night" style={{ margin: 20, marginTop: 0 }} onPress={cancelCall} />
        ) : (
          <View style={{ flexDirection: 'row', gap: 12, padding: 20, paddingTop: 0 }}>
            <Button label="Voice call" icon="phone" style={{ flex: 1 }} onPress={() => router.push('/call')} />
            <Button label="Video call" icon="video" tone="night" style={{ flex: 1 }} onPress={() => router.push({ pathname: '/call', params: { video: '1' } })} />
          </View>
        )}
      </View>
      <View style={{ marginTop: 12 }}>
        <Row art={<Art src={STICKERS.find((x) => x.id === 'fun-13')!.src} />} title="Chat with Santa" note="Ask about the reindeer, the elves or the chimney" onPress={() => router.push('/chat')} />
        <Row art={<Art src={require('../../../assets/art/santa-pin.webp')} />} title="Follow the sleigh" note="Fifty-three stops on Christmas Eve" onPress={() => router.push('/tracker')} />
        <Row art={<Art src={TEMPLATES.find((t) => t.id === 'letter-18')!.src} />} title="The nice list" note="Tick what you did today and look yourself up" onPress={() => router.push('/nice-list')} last />
      </View>
    </TabPage>
  );
}

const Art = ({ src }: { src: number }) => <Image source={src} style={{ width: 60, height: 60 }} contentFit="contain" />;

const s = StyleSheet.create({
  panel: { backgroundColor: C.night, borderRadius: R.panel, overflow: 'hidden', minHeight: 200, justifyContent: 'flex-end' },
  portrait: { position: 'absolute', right: 8, top: 12, width: 124, height: 124 },
});
