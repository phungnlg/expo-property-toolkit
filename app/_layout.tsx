import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider } from 'react-native-safe-area-context';

export default function Layout() {
  return (
    <SafeAreaProvider>
      <StatusBar style="auto" />
      <Stack>
        <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
        <Stack.Screen name="calc/imu" options={{ title: 'IMU tax' }} />
        <Stack.Screen name="calc/milestone" options={{ title: 'Milestone payments' }} />
        <Stack.Screen name="calc/piano-casa" options={{ title: 'Piano Casa volume' }} />
      </Stack>
    </SafeAreaProvider>
  );
}
