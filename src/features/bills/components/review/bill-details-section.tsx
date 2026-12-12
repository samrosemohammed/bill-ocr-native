import { Text, View } from "react-native";

import type {
  ReviewBillDraft,
  ReviewBillDraftField,
} from "../../types/review-bill.type";
import { ReviewField } from "./review-field";

export function BillDetailsSection({
  draft,
  editable,
  onChange,
}: {
  draft: ReviewBillDraft;
  editable: boolean;
  onChange: (field: ReviewBillDraftField, value: string) => void;
}) {
  return (
    <View className="gap-4 rounded-2xl border border-border bg-card p-4">
      <Text className="text-base font-bold text-card-foreground">
        Vendor and bill
      </Text>
      <ReviewField
        label="Vendor name"
        value={draft.vendorName}
        onChangeText={(value) => onChange("vendorName", value)}
        editable={editable}
      />
      <ReviewField
        label="Vendor PAN"
        value={draft.vendorPan}
        onChangeText={(value) => onChange("vendorPan", value)}
        editable={editable}
        keyboardType="number-pad"
      />
      <ReviewField
        label="Bill number"
        value={draft.billNumber}
        onChangeText={(value) => onChange("billNumber", value)}
        editable={editable}
      />
      <View className="flex-row gap-3">
        <View className="flex-1">
          <ReviewField
            label="Bill date (BS)"
            value={draft.billDate}
            onChangeText={(value) => onChange("billDate", value)}
            editable={editable}
          />
        </View>
      </View>
    </View>
  );
}
