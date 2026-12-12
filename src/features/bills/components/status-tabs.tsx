import { Pressable, Text, View } from "react-native";
import { StatusFilter } from "../types/bill.type";

export function StatusTabs({
  value,
  onChange,
  pending,
  confirmed,
}: {
  value: StatusFilter;
  onChange: (value: StatusFilter) => void;
  pending?: number;
  confirmed?: number;
}) {
  const items: { key: StatusFilter; label: string; count?: number }[] = [
    { key: "pending", label: "Pending review", count: pending },
    { key: "confirmed", label: "Confirmed", count: confirmed },
  ];

  return (
    <View className="flex-row rounded-xl border border-border bg-card p-1">
      {items.map((item) => {
        const active = item.key === value;
        return (
          <Pressable
            key={item.key}
            onPress={() => onChange(item.key)}
            accessibilityRole="tab"
            accessibilityState={{ selected: active }}
            className={`flex-1 items-center rounded-lg py-2 ${active ? "bg-primary" : ""}`}
          >
            <Text
              className={`text-sm font-semibold ${
                active ? "text-primary-foreground" : "text-muted-foreground"
              }`}
            >
              {item.label}
              {item.count !== undefined ? ` (${item.count})` : ""}
            </Text>
          </Pressable>
        );
      })}
    </View>
  );
}
