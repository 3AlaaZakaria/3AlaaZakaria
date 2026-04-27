import { Tabs } from 'expo-router';
import { Platform, Text } from 'react-native';
import { colors, typography } from '@/theme';

function TabGlyph({
  glyph,
  color,
  bold,
}: {
  glyph: string;
  color: string;
  bold?: boolean;
}) {
  return (
    <Text
      style={{
        color,
        fontSize: 20,
        fontWeight: bold ? '700' : '500',
        lineHeight: 22,
      }}
    >
      {glyph}
    </Text>
  );
}

export default function TabsLayout() {
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: colors.brand.redwood,
        tabBarInactiveTintColor: colors.neutral.inkSubtle,
        tabBarStyle: {
          backgroundColor: colors.neutral.surface,
          borderTopColor: colors.neutral.border,
          borderTopWidth: 1,
          height: Platform.select({ ios: 84, default: 64 }),
          paddingTop: 6,
          paddingBottom: Platform.select({ ios: 24, default: 8 }),
        },
        tabBarLabelStyle: { ...typography.caption, marginTop: 2 },
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: 'Dashboard',
          tabBarIcon: ({ color }) => <TabGlyph glyph="◉" color={color} />,
        }}
      />
      <Tabs.Screen
        name="expenses"
        options={{
          title: 'Expenses',
          tabBarIcon: ({ color }) => <TabGlyph glyph="≡" color={color} />,
        }}
      />
      <Tabs.Screen
        name="budgets"
        options={{
          title: 'Budgets',
          tabBarIcon: ({ color }) => <TabGlyph glyph="◐" color={color} />,
        }}
      />
      <Tabs.Screen
        name="add"
        options={{
          title: 'Add',
          tabBarIcon: ({ color }) => <TabGlyph glyph="+" color={color} bold />,
        }}
      />
    </Tabs>
  );
}
