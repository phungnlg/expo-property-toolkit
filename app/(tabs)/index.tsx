import { ScrollView, StyleSheet, Text, View } from 'react-native';

export default function Home() {
  return (
    <ScrollView style={styles.container}>
      <Text style={styles.h1}>Renovate & Settle</Text>
      <Text style={styles.sub}>Tools for foreign buyers navigating Italian property.</Text>
      <View style={styles.cards}>
        <Card title="Calculators" body="IMU tax, milestone payments, Piano Casa volume." />
        <Card title="Permits" body="Decide between CILA, SCIA and Permesso di Costruire." />
        <Card title="Deadlines" body="Prima Casa 18-month residency countdown." />
        <Card title="Directory" body="Vetted professionals, filterable by region." />
      </View>
    </ScrollView>
  );
}

function Card({ title, body }: { title: string; body: string }) {
  return (
    <View style={styles.card}>
      <Text style={styles.cardTitle}>{title}</Text>
      <Text style={styles.cardBody}>{body}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff', padding: 16 },
  h1: { fontSize: 26, fontWeight: '800' },
  sub: { color: '#555', marginTop: 4 },
  cards: { marginTop: 20 },
  card: { padding: 16, backgroundColor: '#f3f7f4', borderRadius: 12, marginBottom: 12 },
  cardTitle: { fontSize: 16, fontWeight: '700', color: '#1a5d3a' },
  cardBody: { color: '#444', marginTop: 4 },
});
