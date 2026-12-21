import React, { useMemo, useState } from 'react';
import { View, ScrollView } from 'react-native';
import { Screen, Chip, SearchBox, Grid, H2, Empty } from '../components/ui';
import { CompactCard, FeaturedCard, RowCard } from '../components/DestCards';
import { DESTINATIONS, DEST_MAP } from '../data/destinations';
import { FILTERS } from '../constants/theme';
import { useLayout } from '../components/ui';

export default function ExploreScreen() {
  const [q, setQ] = useState(''); const [f, setF] = useState('All'); const L = useLayout();
  const list = useMemo(() => {
    const t = q.trim().toLowerCase();
    return DESTINATIONS.filter((d) => (f === 'All' || (f === 'International' ? d.region === 'intl' : d.cats.includes(f))) && (!t || `${d.name} ${d.country} ${d.loc} ${d.desc}`.toLowerCase().includes(t)));
  }, [q, f]);
  const browse = f === 'All' && !q.trim();
  return (
    <Screen title="Explore" sub="Fourteen places across the Philippines and abroad.">
      <SearchBox value={q} onChange={setQ} />
      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={{ marginBottom: 8 }}>{FILTERS.map((x) => <Chip key={x} label={x} active={f === x} onPress={() => setF(x)} />)}</ScrollView>
      {browse ? (
        <>
          <FeaturedCard d={DEST_MAP.boracay} />
          <H2>Philippines</H2>
          <Grid>{DESTINATIONS.filter((d) => d.region === 'ph').map((d) => <CompactCard key={d.id} d={d} />)}</Grid>
          <H2>International</H2>
          {DESTINATIONS.filter((d) => d.region === 'intl').map((d) => <View key={d.id} style={{ marginBottom: 10 }}><RowCard d={d} /></View>)}
        </>
      ) : list.length ? <View style={{ marginTop: 8 }}><Grid>{list.map((d) => <CompactCard key={d.id} d={d} />)}</Grid></View>
        : <Empty icon="search" title="No destinations found" text="Clear the search or choose another category." />}
    </Screen>
  );
}
