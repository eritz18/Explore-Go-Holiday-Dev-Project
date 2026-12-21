import React, { useState } from 'react';
import { View } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import NewYearScene from '../components/NewYearScene';
import { Btn } from '../components/ui';
import { StatusBar } from 'expo-status-bar';

export default function CelebrationScreen() {
  const nav = useNavigation(); const ins = useSafeAreaInsets(); const [play, setPlay] = useState(1); const [skip, setSkip] = useState(0);
  return (
    <View style={{ flex: 1 }}>
      <StatusBar style="light" />
      <NewYearScene playKey={play} skipKey={skip} />
      <View style={{ position: 'absolute', top: ins.top + 8, left: ins.left + 12, right: ins.right + 12, flexDirection: 'row', justifyContent: 'space-between' }}>
        <Btn small kind="ghost" icon="close" label="Close" onPress={() => nav.goBack()} fx="none" />
        <View style={{ flexDirection: 'row' }}>
          <Btn small kind="gold" icon="play-skip-forward" label="Skip" onPress={() => setSkip((n) => n + 1)} fx="none" style={{ marginRight: 8 }} />
          <Btn small kind="gold" icon="refresh" label="Replay" onPress={() => { setSkip(0); setPlay((n) => n + 1); }} fx="none" />
        </View>
      </View>
    </View>
  );
}
