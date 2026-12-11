import { ReactNode } from "react";
import { Text, View } from "react-native";
import Brand from "./brand";

interface AuthShellProps {
  title: string;
  description: string;
  children?: ReactNode;
}

export default function AuthShell({
  title,
  description,
  children,
}: AuthShellProps) {
  return (
    <View className="items-center mb-10">
      <Brand />

      <Text className="text-3xl font-bold text-foreground">{title}</Text>

      <Text className="text-muted-foreground mt-2 text-base">
        {description}
      </Text>

      {children}
    </View>
  );
}
