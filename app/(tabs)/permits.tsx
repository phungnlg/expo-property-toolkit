import { useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { permitTree, evaluatePermitTree } from '@/src/tree/permits';

export default function Permits() {
  const [answers, setAnswers] = useState<boolean[]>([]);
  const node = permitTree;
  const result = answers.length === 3 ? evaluatePermitTree(answers) : null;
  return (
    <View style={styles.container}>
      <Text style={styles.h1}>Permit selector</Text>
      <Text style={styles.help}>Answer three questions to identify the right permit class.</Text>

      {!result && (
        <View>
          <Question
            text={getQuestion(answers.length)}
            onYes={() => setAnswers([...answers, true])}
            onNo={() => setAnswers([...answers, false])}
          />
          {answers.length > 0 && (
            <Pressable onPress={() => setAnswers([])} style={styles.reset}>
              <Text style={styles.resetText}>Reset</Text>
            </Pressable>
          )}
        </View>
      )}

      {result && (
        <View style={styles.result}>
          <Text style={styles.resultLabel}>You likely need:</Text>
          <Text style={styles.resultValue}>{result.label}</Text>
          <Text style={styles.resultBody}>{result.body}</Text>
          <Pressable onPress={() => setAnswers([])} style={styles.reset}>
            <Text style={styles.resetText}>Start over</Text>
          </Pressable>
        </View>
      )}
    </View>
  );
}

function getQuestion(step: number) {
  return permitTree.questions[step];
}

function Question({ text, onYes, onNo }: { text: string; onYes: () => void; onNo: () => void }) {
  return (
    <View style={styles.q}>
      <Text style={styles.qText}>{text}</Text>
      <View style={{ flexDirection: 'row', marginTop: 12, gap: 8 }}>
        <Pressable style={[styles.btn, styles.yes]} onPress={onYes}><Text style={styles.btnText}>Yes</Text></Pressable>
        <Pressable style={[styles.btn, styles.no]} onPress={onNo}><Text style={styles.btnText}>No</Text></Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff', padding: 16 },
  h1: { fontSize: 22, fontWeight: '800', color: '#1a5d3a' },
  help: { color: '#555', marginTop: 4, marginBottom: 16 },
  q: { padding: 16, borderRadius: 12, backgroundColor: '#f3f7f4' },
  qText: { fontSize: 16 },
  btn: { flex: 1, padding: 12, borderRadius: 10 },
  yes: { backgroundColor: '#1a5d3a' },
  no: { backgroundColor: '#aaa' },
  btnText: { color: '#fff', textAlign: 'center', fontWeight: '700' },
  reset: { marginTop: 14 },
  resetText: { color: '#1a5d3a', textAlign: 'center' },
  result: { padding: 18, borderRadius: 12, backgroundColor: '#e9f2ec' },
  resultLabel: { color: '#1a5d3a', fontWeight: '600' },
  resultValue: { fontSize: 24, fontWeight: '800', marginVertical: 6 },
  resultBody: { color: '#333', lineHeight: 20 },
});
