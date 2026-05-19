import { useEffect, useMemo, useState } from 'react';
import { FlatList, Pressable, StyleSheet, Text, TextInput, View, ActivityIndicator } from 'react-native';
import { loadDirectory, type Professional } from '@/src/sheet/sheet';

const REGIONS = ['All', 'Lazio', 'Tuscany', 'Lombardy', 'Sicily', 'Puglia'];

export default function Directory() {
  const [list, setList] = useState<Professional[]>([]);
  const [loading, setLoading] = useState(true);
  const [region, setRegion] = useState('All');
  const [q, setQ] = useState('');

  useEffect(() => {
    loadDirectory().then((r) => { setList(r); setLoading(false); });
  }, []);

  const filtered = useMemo(() => {
    const qq = q.trim().toLowerCase();
    return list.filter((p) => {
      if (region !== 'All' && p.region !== region) return false;
      if (!qq) return true;
      return (`${p.name} ${p.profession}`).toLowerCase().includes(qq);
    });
  }, [list, region, q]);

  return (
    <View style={styles.container}>
      <TextInput style={styles.input} placeholder="Search" value={q} onChangeText={setQ} />
      <View style={styles.chips}>
        {REGIONS.map((r) => (
          <Pressable key={r} style={[styles.chip, region === r && styles.chipOn]} onPress={() => setRegion(r)}>
            <Text style={[styles.chipText, region === r && styles.chipTextOn]}>{r}</Text>
          </Pressable>
        ))}
      </View>
      {loading ? (
        <ActivityIndicator style={{ marginTop: 24 }} />
      ) : (
        <FlatList
          data={filtered}
          keyExtractor={(p) => p.id}
          renderItem={({ item }) => (
            <View style={styles.row}>
              <Text style={styles.name}>{item.name}</Text>
              <Text style={styles.profession}>{item.profession} · {item.region}</Text>
              <Text style={styles.contact}>{item.email} · {item.phone}</Text>
            </View>
          )}
          ListEmptyComponent={<Text style={styles.empty}>No professionals match.</Text>}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff', padding: 12 },
  input: { borderWidth: 1, borderColor: '#ddd', borderRadius: 8, padding: 10, marginBottom: 8 },
  chips: { flexDirection: 'row', flexWrap: 'wrap', marginBottom: 8 },
  chip: { paddingHorizontal: 12, paddingVertical: 6, borderRadius: 16, borderWidth: 1, borderColor: '#ccc', margin: 4 },
  chipOn: { backgroundColor: '#1a5d3a', borderColor: '#1a5d3a' },
  chipText: { fontSize: 12, color: '#444' },
  chipTextOn: { color: '#fff' },
  row: { padding: 12, borderBottomWidth: 1, borderColor: '#f0f0f0' },
  name: { fontSize: 15, fontWeight: '700' },
  profession: { color: '#1a5d3a', fontSize: 12, marginTop: 2 },
  contact: { color: '#666', fontSize: 12, marginTop: 4 },
  empty: { textAlign: 'center', color: '#888', padding: 24 },
});
