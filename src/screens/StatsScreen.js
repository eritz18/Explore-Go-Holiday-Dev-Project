import React from 'react';
import { View } from 'react-native';
import { Text } from '../components/Text';
import { Screen, Card, Bar, H2, useLayout } from '../components/ui';
import { C, EXP_CATS, EXP_COLORS } from '../constants/theme';
import { useStore } from '../hooks/useStore';
import { money, moneyShort } from '../utils/helpers';

const Tile = ({ label, value, dark, children, style }) => { const L = useLayout();
  return <Card dark={dark} style={[{ padding: 16 }, style]}><Text style={{ color: dark ? C.cream : C.sub, fontSize: 13 }}>{label}</Text>
    <Text numberOfLines={1} adjustsFontSizeToFit minimumFontScale={0.55} style={{ color: dark ? C.gold : C.text, fontSize: L.f(32), fontWeight: '800', letterSpacing: -1, marginTop: 4 }}>{value}</Text>{children}</Card>; };
export default function StatsScreen() {
  const { stats: st } = useStore(); const max = Math.max(1, ...EXP_CATS.map((c) => st.byCat[c] || 0)); const L = useLayout();
  const half = { width: L.cols === 1 ? '100%' : '50%', padding: 5 };
  return (
    <Screen back title="Travel Statistics" sub="Updates automatically as you plan.">
      <View style={{ flexDirection: 'row', flexWrap: 'wrap', margin: -5 }}>
        <View style={half}><Tile dark label="Planned trips" value={st.planned} /></View>
        <View style={half}><Tile label="Completed trips" value={st.completed} /></View>
        <View style={half}><Tile label="Saved destinations" value={st.saved} /></View>
        <View style={half}><Tile label="Packing complete" value={`${st.pack}%`}><View style={{ marginTop: 10 }}><Bar pct={st.pack} color={C.ok} /></View></Tile></View>
        <View style={half}><Tile label="Total planned budget" value={money(st.budget)} /></View>
        <View style={half}><Tile label="Recorded expenses" value={money(st.spent)}><View style={{ marginTop: 10 }}><Bar pct={st.budget ? (st.spent / st.budget) * 100 : 0} /></View></Tile></View>
      </View>
      <H2>Spending by category</H2>
      <Card style={{ flexDirection: 'row', alignItems: 'flex-end', justifyContent: 'space-between', height: 190, paddingTop: 24 }}>
        {EXP_CATS.map((c) => <View key={c} style={{ flex: 1, alignItems: 'center', justifyContent: 'flex-end', height: '100%' }}>
          <Text style={{ fontSize: 10, color: C.sub, marginBottom: 4 }} numberOfLines={1}>{st.byCat[c] ? moneyShort(st.byCat[c]) : ''}</Text>
          <View style={{ width: '60%', height: Math.max(3, ((st.byCat[c] || 0) / max) * 100), backgroundColor: EXP_COLORS[c], borderRadius: 3 }} />
          <Text style={{ fontSize: 10, color: C.text, marginTop: 6 }} numberOfLines={1}>{c.slice(0, 5)}</Text></View>)}
      </Card>
    </Screen>
  );
}
