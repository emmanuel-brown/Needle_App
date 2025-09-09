import { useFonts } from 'expo-font';
import { Stack, useRouter } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import 'react-native-reanimated';
import '../global.css';

import ThemeGate from '@/components/themeGate';
import { FIRST_LAUNCH_KEY } from '@/constants/app';
import { ThemeProvider } from '@/hooks/themeProvider';
import { useColorScheme } from '@/hooks/useColorScheme';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useEffect, useState } from 'react';

export default function RootLayout() {
  const router = useRouter()
  const colorScheme = useColorScheme();
  const [colorMode, setColorMode] = useState < 'light' | 'dark' >('dark')
  const [loaded] = useFonts({
    SpaceMono: require('../assets/fonts/SpaceMono-Regular.ttf'),
  });

  const [firstSeen, setFirstSeen] = useState<boolean | null>(null); // null = loading

  useEffect(() => {
    (async () => {
      const flag = await AsyncStorage.getItem(FIRST_LAUNCH_KEY);
      setFirstSeen(flag === 'false' || !flag);
      
      await AsyncStorage.setItem(FIRST_LAUNCH_KEY, 'false');
    })()
  }, [])

  useEffect(() => {
    if(firstSeen) {
      router.replace('/(welcoming)/welcome')
    }
  }, [firstSeen])

  if (!loaded) {
    // Async font loading only occurs in development.
    return null;
  }

  return (
    <ThemeProvider>
      <ThemeGate>
        <Stack screenOptions={{ headerShown: false }}>
          <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
          <Stack.Screen name="+not-found" />
        </Stack>
        <StatusBar style="auto" />
      </ThemeGate>
    </ThemeProvider>
  );
}
