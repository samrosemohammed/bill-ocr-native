import { Stack } from "expo-router";

import { useThemeColors } from "@/lib/theme";

export default function AppLayout() {
  const colors = useThemeColors();

  return (
    <Stack screenOptions={{ headerShown: false }}>
      <Stack.Screen name="(tabs)" />
      <Stack.Screen
        name="bills/[id]"
        options={{ headerShown: true, title: "Review bill" }}
      >
        <Stack.Header
          style={{
            backgroundColor: colors.background,
            color: colors.text,
            shadowColor: "transparent",
          }}
        />
      </Stack.Screen>
    </Stack>
  );
}
