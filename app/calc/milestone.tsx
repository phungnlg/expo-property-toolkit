import { useState } from 'react';
import { ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { milestoneBuilder } from '@/src/calc/milestone';

export default function Milestone() {
  const [price, setPrice] = useState('250000');
  const [reservation, setReservation] = useState('5000');
  const [preliminarePct, setPreliminarePct] = useState('20');
  const out = milestoneBuilder({
    purchasePrice: parseFloat(price) || 0,
    reservationFee: parseFloat(reservation) || 0,
    preliminarePct: parseFloat(preliminarePct) || 0,
  });
  return (
    <ScrollView style={styles.container}>
      <Field label="Purchase price (€)" value={price} onChange={setPrice} />
      <Field label="Reservation fee (€)" value={reservation} onChange={setReservation} />
      <Field label="Preliminare %" value={preliminarePct} onChange={setPreliminarePct} />
      <View style={styles.box}>
        {out.steps.map((s) => (
          <View key={s.label} style={styles.row}>
            <Text style={styles.k}>{s.label}</Text>
            <Text style={styles.v}>€ {s.amount.toFixed(2)}</Text>
          </View>
        ))}
        <View style={styles.divider} />
        <View style={styles.row}>
          <Text style={styles.kTot}>Balance at rogito</Text>
          <Text style={styles.vTot}>€ {out.rogito.toFixed(2)}</Text>
        </View>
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
  box: { padding: 16, borderRadius: 12, backgroundColor: '#f3f7f4', marginTop: 12 },
  row: { flexDirection: 'row', justifyContent: 'space-between', paddingVertical: 6 },
  k: { color: '#666', fontSize: 13 },
  v: { fontWeight: '700' },
  kTot: { color: '#1a5d3a', fontWeight: '700' },
  vTot: { color: '#1a5d3a', fontWeight: '800', fontSize: 16 },
  divider: { height: 1, backgroundColor: '#cfdcd3', marginVertical: 8 },
});
