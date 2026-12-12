import { Pressable, Text, View } from "react-native";
import { BillListItem } from "../types/bill.type";

const money = (v: string | null) =>
  v === null
    ? "—"
    : `Rs. ${Number(v).toLocaleString("en-IN", {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2,
      })}`;

export function BillCard({
  bill,
  onPress,
}: {
  bill: BillListItem;
  onPress: () => void;
}) {
  const pending = bill.status === "PENDING_REVIEW";
  const subtitle = [
    bill.billNumber ? `#${bill.billNumber}` : null,
    bill.billDateBs,
  ]
    .filter(Boolean)
    .join(" · ");

  return (
    <Pressable
      onPress={onPress}
      className="mb-3 rounded-2xl border border-border bg-card p-4 active:opacity-80"
    >
      <View className="flex-row items-start justify-between">
        <View className="flex-1 pr-3">
          <Text
            className="text-base font-semibold text-card-foreground"
            numberOfLines={1}
          >
            {bill.vendorName || "Unknown vendor"}
          </Text>
          <Text className="mt-1 text-sm text-muted-foreground">
            {subtitle || "No date"}
          </Text>
        </View>
        <Text className="font-bold text-card-foreground">
          {money(bill.total)}
        </Text>
      </View>

      <View className="mt-3 flex-row">
        <View
          className={`rounded-full px-3 py-1 ${pending ? "bg-muted" : "bg-primary"}`}
        >
          <Text
            className={`text-xs font-semibold ${
              pending ? "text-muted-foreground" : "text-primary-foreground"
            }`}
          >
            {pending ? "Needs review" : "Confirmed"}
          </Text>
        </View>
      </View>
    </Pressable>
  );
}
