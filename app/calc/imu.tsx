import { useState } from 'react';
import { ScrollView, StyleSheet, Switch, Text, TextInput, View } from 'react-native';
import { calculateImu } from '@/src/calc/imu';

export default function ImuCalc() {
  const [rendita, setRendita] = useState('600');
  const [aliquota, setAliquota] = useState('10.6');
  const [primaCasa, setPrimaCasa] = useState(false);
  const result = calculateImu({
    renditaCatastale: parseFloat(rendita) || 0,
    aliquotaPermille: parseFloat(aliquota) || 0,
    primaCasa,
  });
  return (
    <ScrollView style={styles.container}>
      <Field label="Rendita catastale (€)" value={rendita} onChange={setRendita} />
      <Field label="Aliquota (‰)" value={aliquota} onChange={setAliquota} />
      <View style={styles.row}>
        <Text>Prima Casa (luxury excl.)</Text>
        <Switch value={primaCasa} onValueChange={setPrimaCasa} />
      </View>
      <View style={styles.box}>
        <Text style={styles.k}>Imponibile</Text>
        <Text style={styles.v}>€ {result.imponibile.toFixed(2)}</Text>
        <Text style={styles.k}>Annual IMU</Text>
        <Text style={[styles.v, styles.big]}>€ {result.annual.toFixed(2)}</Text>
        {primaCasa && <Text style={styles.note}>Prima Casa (non-luxury) is generally IMU-exempt.</Text>}
      </View>
    </ScrollView>
  );
}

function Field({ label, value, onChange }: { label: string; value: string; onChange: (v: string) => void }) {
  return (
    <View style={{ marginBottom: 12 }}>
      <Text style={styles.label}>{label}</Text>
      <TextInput style={styles.input} value={value} onChangeText={onChange} keyboardType="decimal-pad" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff', padding: 16 },
  label: { color: '#666', fontSize: 12, marginBottom: 4 },
  input: { borderWidth: 1, borderColor: '#ddd', padding: 12, borderRadius: 8, fontSize: 16 },
  row: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginVertical: 12 },
  box: { padding: 16, borderRadius: 12, backgroundColor: '#f3f7f4', marginTop: 16 },
  k: { color: '#666', fontSize: 12, marginTop: 8 },
  v: { fontSize: 18, fontWeight: '700' },
  big: { fontSize: 28, color: '#1a5d3a', marginTop: 4 },
  note: { marginTop: 8, color: '#1a5d3a', fontSize: 12 },
});
