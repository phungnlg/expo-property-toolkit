import { Tabs } from 'expo-router';

export default function TabsLayout() {
  return (
    <Tabs screenOptions={{ tabBarActiveTintColor: '#1a5d3a' }}>
      <Tabs.Screen name="index" options={{ title: 'Home' }} />
      <Tabs.Screen name="calculators" options={{ title: 'Calculators' }} />
      <Tabs.Screen name="permits" options={{ title: 'Permits' }} />
      <Tabs.Screen name="deadlines" options={{ title: 'Deadlines' }} />
      <Tabs.Screen name="directory" options={{ title: 'Directory' }} />
    </Tabs>
  );
}
