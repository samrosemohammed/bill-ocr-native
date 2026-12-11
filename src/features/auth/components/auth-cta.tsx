import { Text, TouchableOpacity, View } from "react-native";

interface AuthCTAProps {
  message: string;
  actionText: string;
  onPress: () => void;
}

export function AuthCTA({ message, actionText, onPress }: AuthCTAProps) {
  return (
    <View className="flex-row justify-center mt-7">
      <Text className="text-muted-foreground">{message} </Text>

      <TouchableOpacity onPress={onPress}>
        <Text className="text-primary font-bold">{actionText}</Text>
      </TouchableOpacity>
    </View>
  );
}
