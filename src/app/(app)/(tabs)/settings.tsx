import { Pressable, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { authClient } from "@/lib/auth-client";

export default function SettingsScreen() {
  const insets = useSafeAreaInsets();
  const { data: session } = authClient.useSession();

  return (
    <View
      className="flex-1 gap-4 bg-background px-5"
      style={{ paddingTop: insets.top + 16 }}
    >
      <Text className="text-2xl font-bold text-foreground">Settings</Text>

      <View className="rounded-2xl border border-border bg-card p-4">
        <Text className="font-semibold text-card-foreground">
          {session?.user.name}
        </Text>
        <Text className="text-muted-foreground">{session?.user.email}</Text>
      </View>

      <Pressable
        onPress={() => authClient.signOut()}
        className="items-center rounded-xl bg-primary py-4"
      >
        <Text className="font-bold text-primary-foreground">Sign out</Text>
      </Pressable>
    </View>
  );
}
