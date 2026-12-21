import React, { useState } from 'react';
import { Screen, SearchBox, Grid, Empty, Btn } from '../components/ui';
import { CompactCard } from '../components/DestCards';
import { DEST_MAP } from '../data/destinations';
import { useStore } from '../hooks/useStore';
import { useNavigation } from '@react-navigation/native';

export default function WishlistScreen() {
  const s = useStore(); const nav = useNavigation(); const [q, setQ] = useState('');
  const all = Array.from(new Set(s.wishlist)).map((id) => DEST_MAP[id]).filter(Boolean);
  const t = q.trim().toLowerCase(); const list = t ? all.filter((d) => `${d.name} ${d.country} ${d.loc}`.toLowerCase().includes(t)) : all;
  return (
    <Screen title="Wishlist" sub={`${all.length} saved destination${all.length === 1 ? '' : 's'}`}>
      {all.length ? <SearchBox value={q} onChange={setQ} placeholder="Search your wishlist" /> : null}
      {list.length ? <Grid>{list.map((d) => <CompactCard key={d.id} d={d} />)}</Grid>
        : <Empty icon="heart-outline" title={all.length ? 'No matches' : 'Your wishlist is empty'} text={all.length ? 'Try another search.' : 'Tap the heart on a destination to save it here.'} action={all.length ? null : <Btn label="Explore destinations" onPress={() => nav.navigate('Explore')} />} />}
    </Screen>
  );
}
