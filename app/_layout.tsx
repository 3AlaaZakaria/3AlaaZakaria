import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { colors } from '@/theme';

export default function RootLayout() {
  return (
    <GestureHandlerRootView style={{ flex: 1, backgroundColor: colors.neutral.canvas }}>
      <SafeAreaProvider>
        <StatusBar style="dark" />
        <Stack
          screenOptions={{
            headerShown: false,
            contentStyle: { backgroundColor: colors.neutral.canvas },
          }}
        >
          <Stack.Screen name="(tabs)" />
          <Stack.Screen
            name="expense/[id]"
            options={{
              presentation: 'modal',
              headerShown: true,
              title: 'Edit expense',
              headerStyle: { backgroundColor: colors.neutral.canvas },
              headerTitleStyle: { color: colors.neutral.ink },
              headerTintColor: colors.brand.redwood,
            }}
          />
        </Stack>
      </SafeAreaProvider>
    </GestureHandlerRootView>
  );
}
