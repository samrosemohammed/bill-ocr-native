import { useState } from "react";
import {
  Text,
  TextInput,
  TextInputProps,
  TouchableOpacity,
  View,
} from "react-native";

import { Eye, EyeOff } from "lucide-react-native";

interface AuthInputProps extends TextInputProps {
  label: string;
  error?: string;
  isPassword?: boolean;
}

export const AuthInput = ({
  label,
  error,
  isPassword = false,
  className,
  ...props
}: AuthInputProps) => {
  const [showPassword, setShowPassword] = useState(false);

  return (
    <View className="mb-5">
      <Text className="text-foreground font-semibold mb-2">{label}</Text>

      <View
        className={`bg-card border rounded-xl px-4 flex-row items-center ${
          error ? "border-destructive" : "border-input"
        }`}
      >
        <TextInput
          {...props}
          secureTextEntry={isPassword && !showPassword}
          placeholderTextColor="#9CA3AF"
          className={`flex-1 py-4 text-card-foreground ${className ?? ""}`}
        />

        {isPassword && (
          <TouchableOpacity
            onPress={() => setShowPassword((prev) => !prev)}
            accessibilityRole="button"
            accessibilityLabel={
              showPassword ? "Hide password" : "Show password"
            }
          >
            {showPassword ? (
              <EyeOff size={20} color="rgb(20, 71, 230)" />
            ) : (
              <Eye size={20} color="rgb(20, 71, 230)" />
            )}
          </TouchableOpacity>
        )}
      </View>

      {error ? (
        <Text className="text-destructive text-sm mt-1">{error}</Text>
      ) : null}
    </View>
  );
};
