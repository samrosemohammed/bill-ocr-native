import { Text, TextInput, View, type TextInputProps } from "react-native";

export function ReviewField({
  label,
  value,
  onChangeText,
  editable,
  keyboardType = "default",
}: {
  label: string;
  value: string;
  onChangeText: (value: string) => void;
  editable: boolean;
  keyboardType?: TextInputProps["keyboardType"];
}) {
  return (
    <View className="gap-1.5">
      <Text className="text-sm font-medium text-card-foreground">{label}</Text>
      <TextInput
        accessibilityLabel={label}
        className="rounded-xl border border-border bg-background px-3 py-3 text-base text-foreground"
        value={value}
        onChangeText={onChangeText}
        editable={editable}
        keyboardType={keyboardType}
        placeholder={`Enter ${label.toLowerCase()}`}
        placeholderTextColor="#9CA3AF"
        autoCapitalize={keyboardType === "default" ? "words" : "none"}
      />
    </View>
  );
}
