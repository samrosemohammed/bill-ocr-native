import Brand from "@/app/components/brand";
import { ReactNode } from "react";
import { Text, View } from "react-native";

interface AuthHeaderProps {
  title: string;
  description: string;
  children?: ReactNode;
}

export const AuthHeader = ({
  title,
  description,
  children,
}: AuthHeaderProps) => {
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
};
