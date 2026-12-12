import { Pressable, Text, View } from "react-native";

import type {
  ReviewBillDraft,
  ReviewBillDraftItem,
} from "../../types/review-bill.type";
import { ReviewField } from "./review-field";

export function BillItemsSection({
  items,
  editable,
  onAdd,
  onChange,
  onRemove,
}: {
  items: ReviewBillDraft["items"];
  editable: boolean;
  onAdd: () => void;
  onChange: (
    key: string,
    field: keyof Omit<ReviewBillDraftItem, "key">,
    value: string,
  ) => void;
  onRemove: (key: string) => void;
}) {
  return (
    <View className="gap-4 rounded-2xl border border-border bg-card p-4">
      <Text className="text-base font-bold text-card-foreground">Items</Text>
      {items.length ? (
        items.map((item, index) => (
          <View
            key={item.key}
            className="gap-3 border-b border-border pb-4 last:border-b-0 last:pb-0"
          >
            <View className="flex-row items-center justify-between">
              <Text className="font-semibold text-card-foreground">
                Item {index + 1}
              </Text>
              {editable ? (
                <Pressable
                  onPress={() => onRemove(item.key)}
                  accessibilityRole="button"
                  accessibilityLabel={`Remove item ${index + 1}`}
                  className="px-2 py-1"
                >
                  <Text className="font-semibold text-destructive">Remove</Text>
                </Pressable>
              ) : null}
            </View>
            <ReviewField
              label="Item name"
              value={item.name}
              onChangeText={(value) => onChange(item.key, "name", value)}
              editable={editable}
            />
            <View className="flex-row gap-3">
              <View className="flex-1">
                <ReviewField
                  label="Quantity"
                  value={item.qty}
                  onChangeText={(value) => onChange(item.key, "qty", value)}
                  editable={editable}
                  keyboardType="decimal-pad"
                />
              </View>
              <View className="flex-1">
                <ReviewField
                  label="Rate"
                  value={item.rate}
                  onChangeText={(value) => onChange(item.key, "rate", value)}
                  editable={editable}
                  keyboardType="decimal-pad"
                />
              </View>
            </View>
            <ReviewField
              label="Amount"
              value={item.amount}
              onChangeText={(value) => onChange(item.key, "amount", value)}
              editable={editable}
              keyboardType="decimal-pad"
            />
          </View>
        ))
      ) : (
        <Text className="text-sm text-muted-foreground">
          No line items were detected.
        </Text>
      )}
      {editable ? (
        <Pressable
          onPress={onAdd}
          className="items-center rounded-xl border border-border py-3"
          accessibilityRole="button"
        >
          <Text className="font-semibold text-primary">Add item</Text>
        </Pressable>
      ) : null}
    </View>
  );
}
