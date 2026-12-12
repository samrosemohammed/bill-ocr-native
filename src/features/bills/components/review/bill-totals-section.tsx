import { Text, View } from "react-native";

import type {
  ReviewBillDraft,
  ReviewBillDraftField,
} from "../../types/review-bill.type";
import { ReviewField } from "./review-field";

export function BillTotalsSection({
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
      <Text className="text-base font-bold text-card-foreground">Totals</Text>
      <ReviewField
        label="Subtotal"
        value={draft.subTotal}
        onChangeText={(value) => onChange("subTotal", value)}
        editable={editable}
        keyboardType="decimal-pad"
      />
      <ReviewField
        label="VAT"
        value={draft.vat}
        onChangeText={(value) => onChange("vat", value)}
        editable={editable}
        keyboardType="decimal-pad"
      />
      <ReviewField
        label="Total"
        value={draft.total}
        onChangeText={(value) => onChange("total", value)}
        editable={editable}
        keyboardType="decimal-pad"
      />
    </View>
  );
}
