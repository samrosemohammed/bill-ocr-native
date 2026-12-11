import { useRouter } from "expo-router";
import { Pressable, Text, View } from "react-native";

export default function Index() {
  const router = useRouter();
  return (
    <View className="flex-1 items-center justify-center">
      <Text className="text-xl font-bold">Welcome to Nativewind!</Text>
      <Pressable
        className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded"
        onPress={() => router.push("/login")}
      >
        <Text>Press me</Text>
      </Pressable>
      <Pressable
        className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded mt-4"
        onPress={() => router.push("/(auth)/reset-password")}
      >
        <Text>Reset Password</Text>
      </Pressable>
    </View>
  );
}
