import { ThemeProvider } from "@react-navigation/native";
import { Stack } from "expo-router";
import { StatusBar } from "expo-status-bar";
import "./global.css";

import { authClient } from "@/lib/auth-client";
import { QueryProvider } from "@/lib/query-provider";
import { useNavigationTheme } from "@/lib/theme";

export default function RootLayout() {
  const navTheme = useNavigationTheme(); // hooks stay above the early return
  const { data: session, isPending } = authClient.useSession();

  if (isPending) return null;

  return (
    <ThemeProvider value={navTheme}>
      <QueryProvider>
        <Stack screenOptions={{ headerShown: false }}>
          <Stack.Protected guard={!!session}>
            <Stack.Screen name="(app)" />
          </Stack.Protected>
          <Stack.Protected guard={!session}>
            <Stack.Screen name="(auth)" />
          </Stack.Protected>
        </Stack>
      </QueryProvider>
      <StatusBar style="auto" />
    </ThemeProvider>
  );
}
