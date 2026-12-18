import * as Clipboard from 'expo-clipboard';
import { router } from 'expo-router';
import { useState } from 'react';
import { Share, View } from 'react-native';
import { Chips, IconButton, Page, tick, Txt } from '../components/ui';
import { T } from '../lib/lang';
import { C, GUTTER } from '../theme';

const GROUPS = T.wishes.groups.map((g, i) => ({ id: String(i), label: g.label }));

export default function Wishes() {
  const [group, setGroup] = useState('0');
  const [copied, setCopied] = useState<string | null>(null);
  return (
    <Page title={T.play.wishes}>
      <View style={{ marginHorizontal: -GUTTER }}><Chips options={GROUPS} value={group} onChange={setGroup} /></View>
      <View style={{ marginTop: 8 }}>
        {T.wishes.groups[Number(group)].lines.map((w, i) => (
          <View key={w} style={[{ paddingTop: 20, paddingBottom: 8 }, i > 0 && { borderTopWidth: 1, borderTopColor: C.line }]}>
            <Txt v="hand" style={{ fontSize: 28, lineHeight: 34 }}>{w}</Txt>
            <View style={{ flexDirection: 'row', marginLeft: -13, marginTop: 4 }}>
              <IconButton name="palette" label={`${T.home.onCard}: ${w}`} color={C.ink2} onPress={() => router.push({ pathname: '/editor', params: { template: 'card-04', text: w } })} />
              <IconButton name={copied === w ? 'check' : 'copy'} label={`${copied === w ? T.wishes.copied : T.wishes.copy}: ${w}`} color={copied === w ? C.good : C.ink2} onPress={() => Clipboard.setStringAsync(w).then(() => { tick(); setCopied(w); })} />
              <IconButton name="share-3" label={`${T.wishes.share}: ${w}`} color={C.ink2} onPress={() => Share.share({ message: w })} />
            </View>
          </View>
        ))}
      </View>
    </Page>
  );
}
