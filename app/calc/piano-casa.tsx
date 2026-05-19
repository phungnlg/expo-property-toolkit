import { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { calculatePianoCasa, REGION_BONUS } from '@/src/calc/piano-casa';

export default function PianoCasa() {
  const [volume, setVolume] = useState('300');
  const [region, setRegion] = useState<keyof typeof REGION_BONUS>('Lazio');
  const out = calculatePianoCasa({ existingVolume: parseFloat(volume) || 0, region });

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.label}>Existing volume (m³)</Text>
      <TextInput style={styles.input} value={volume} onChangeText={setVolume} keyboardType="decimal-pad" />
      <Text style={styles.label}>Region</Text>
      <View style={styles.chips}>
        {(Object.keys(REGION_BONUS) as Array<keyof typeof REGION_BONUS>).map((r) => (
          <Pressable key={r} style={[styles.chip, region === r && styles.chipOn]} onPress={() => setRegion(r)}>
            <Text style={[styles.chipText, region === r && styles.chipTextOn]}>{r}</Text>
          </Pressable>
        ))}
      </View>
      <View style={styles.box}>
        <Text style={styles.k}>Bonus %</Text>
        <Text style={styles.v}>{out.bonusPct}%</Text>
        <Text style={styles.k}>Added volume</Text>
        <Text style={styles.v}>{out.added.toFixed(2)} m³</Text>
        <Text style={styles.k}>Total new volume</Text>
        <Text style={[styles.v, styles.big]}>{out.total.toFixed(2)} m³</Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff', padding: 16 },
  label: { color: '#666', fontSize: 12, marginBottom: 6, marginTop: 8 },
  input: { borderWidth: 1, borderColor: '#ddd', padding: 12, borderRadius: 8, fontSize: 16 },
  chips: { flexDirection: 'row', flexWrap: 'wrap' },
  chip: { paddingHorizontal: 12, paddingVertical: 6, borderRadius: 16, borderWidth: 1, borderColor: '#ccc', margin: 4 },
  chipOn: { backgroundColor: '#1a5d3a', borderColor: '#1a5d3a' },
  chipText: { fontSize: 12, color: '#444' },
  chipTextOn: { color: '#fff' },
  box: { padding: 16, borderRadius: 12, backgroundColor: '#f3f7f4', marginTop: 16 },
  k: { color: '#666', fontSize: 12, marginTop: 8 },
  v: { fontSize: 18, fontWeight: '700' },
  big: { fontSize: 26, color: '#1a5d3a' },
});
