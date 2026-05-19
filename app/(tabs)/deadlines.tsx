import { useState } from 'react';
import { Platform, Pressable, StyleSheet, Text, View } from 'react-native';

export default function Deadlines() {
  const [purchaseDate, setPurchaseDate] = useState<string>(new Date().toISOString().slice(0, 10));
  const deadline = new Date(purchaseDate);
  deadline.setMonth(deadline.getMonth() + 18);
  const daysLeft = Math.ceil((deadline.getTime() - Date.now()) / (1000 * 60 * 60 * 24));

  return (
    <View style={styles.container}>
      <Text style={styles.h1}>Prima Casa countdown</Text>
      <Text style={styles.help}>
        You must establish residency in the same comune within 18 months of the rogito date to keep Prima Casa tax benefits.
      </Text>
      <Text style={styles.label}>Rogito date (YYYY-MM-DD)</Text>
      <DateText value={purchaseDate} onChange={setPurchaseDate} />
      <View style={styles.box}>
        <Text style={styles.target}>Deadline: {deadline.toDateString()}</Text>
        <Text style={[styles.days, daysLeft < 60 && { color: '#cf222e' }]}>
          {daysLeft} days left
        </Text>
      </View>
    </View>
  );
}

function DateText({ value, onChange }: { value: string; onChange: (v: string) => void }) {
  return (
    <Pressable
      style={styles.dateInput}
      onPress={() => {
        if (Platform.OS === 'web') return;
      }}
    >
      <Text style={{ fontSize: 16 }}>{value}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff', padding: 16 },
  h1: { fontSize: 22, fontWeight: '800', color: '#1a5d3a' },
  help: { color: '#555', marginTop: 6, marginBottom: 18 },
  label: { color: '#666', fontSize: 12, marginBottom: 6 },
  dateInput: { borderWidth: 1, borderColor: '#ddd', padding: 12, borderRadius: 8 },
  box: { marginTop: 18, padding: 18, borderRadius: 12, backgroundColor: '#f3f7f4' },
  target: { fontSize: 14, color: '#444' },
  days: { fontSize: 32, fontWeight: '800', marginTop: 6, color: '#1a5d3a' },
});
