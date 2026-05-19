import { Pressable, StyleSheet, Text, View } from 'react-native';
import { useRouter } from 'expo-router';

export default function Calculators() {
  const router = useRouter();
  const items: Array<{ k: string; label: string; sub: string; href: any }> = [
    { k: 'imu', label: 'IMU property tax', sub: 'rendita × 1.05 × 1.6 × aliquota', href: '/calc/imu' },
    { k: 'milestone', label: 'Milestone payment', sub: 'reservation / preliminare / rogito', href: '/calc/milestone' },
    { k: 'piano', label: 'Piano Casa volume', sub: 'volume × regional bonus %', href: '/calc/piano-casa' },
  ];
  return (
    <View style={styles.container}>
      {items.map((i) => (
        <Pressable key={i.k} style={styles.row} onPress={() => router.push(i.href)}>
          <Text style={styles.label}>{i.label}</Text>
          <Text style={styles.sub}>{i.sub}</Text>
        </Pressable>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff', padding: 16 },
  row: { padding: 16, borderRadius: 12, backgroundColor: '#f3f7f4', marginBottom: 12 },
  label: { fontSize: 16, fontWeight: '700', color: '#1a5d3a' },
  sub: { color: '#666', marginTop: 4, fontSize: 13 },
});
