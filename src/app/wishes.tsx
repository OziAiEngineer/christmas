import * as Clipboard from 'expo-clipboard';
import { router } from 'expo-router';
import { useState } from 'react';
import { Share, View } from 'react-native';
import { Chips, IconButton, Page, tick, Txt } from '../components/ui';
import { WISHES } from '../data/wishes';
import { C, GUTTER } from '../theme';

type Group = keyof typeof WISHES;
const GROUPS = (Object.keys(WISHES) as Group[]).map((id) => ({ id, label: id }));

export default function Wishes() {
  const [group, setGroup] = useState<Group>(GROUPS[0].id);
  const [copied, setCopied] = useState<string | null>(null);
  return (
    <Page title="Wishes">
      <View style={{ marginHorizontal: -GUTTER }}><Chips options={GROUPS} value={group} onChange={setGroup} /></View>
      <View style={{ marginTop: 8 }}>
        {WISHES[group].map((w, i) => (
          <View key={w} style={[{ paddingTop: 20, paddingBottom: 8 }, i > 0 && { borderTopWidth: 1, borderTopColor: C.line }]}>
            <Txt v="hand" style={{ fontSize: 28, lineHeight: 34 }}>{w}</Txt>
            <View style={{ flexDirection: 'row', marginLeft: -13, marginTop: 4 }}>
              <IconButton name="palette" label={`Put it on a card: ${w}`} color={C.ink2} onPress={() => router.push({ pathname: '/editor', params: { template: 'card-04', text: w } })} />
              <IconButton name={copied === w ? 'check' : 'copy'} label={`${copied === w ? 'Copied' : 'Copy'}: ${w}`} color={copied === w ? C.good : C.ink2} onPress={() => Clipboard.setStringAsync(w).then(() => { tick(); setCopied(w); })} />
              <IconButton name="share-3" label={`Share: ${w}`} color={C.ink2} onPress={() => Share.share({ message: w })} />
            </View>
          </View>
        ))}
      </View>
    </Page>
  );
}
