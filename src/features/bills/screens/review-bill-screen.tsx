import { useLocalSearchParams } from "expo-router";
import {
  ActivityIndicator,
  Image,
  Pressable,
  ScrollView,
  Text,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { useThemeColors } from "@/lib/theme";

import { BillDetailsSection } from "../components/review/bill-details-section";
import { BillItemsSection } from "../components/review/bill-items-section";
import { BillTotalsSection } from "../components/review/bill-totals-section";
import { useReviewBill } from "../hooks/use-review-bill";

export default function ReviewBillScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const billId = Number(id);
  const validId = Number.isInteger(billId) && billId > 0;
  const insets = useSafeAreaInsets();
  const colors = useThemeColors();
  const review = useReviewBill(billId, validId);

  if (!validId) {
    return (
      <View className="flex-1 items-center justify-center bg-background px-8">
        <Text className="text-center text-destructive">Invalid bill id.</Text>
      </View>
    );
  }

  if (review.query.isPending) {
    return (
      <View className="flex-1 items-center justify-center bg-background">
        <ActivityIndicator color={colors.primary} />
      </View>
    );
  }

  if (review.query.isError || !review.bill) {
    return (
      <View className="flex-1 items-center justify-center gap-3 bg-background px-8">
        <Text className="text-center text-destructive">
          {review.query.error?.message ?? "Bill not found."}
        </Text>
        <Pressable
          onPress={() => review.query.refetch()}
          className="rounded-xl bg-primary px-5 py-3"
        >
          <Text className="font-semibold text-primary-foreground">
            Try again
          </Text>
        </Pressable>
      </View>
    );
  }

  return (
    <View className="flex-1 bg-background">
      <ScrollView
        keyboardShouldPersistTaps="handled"
        contentContainerStyle={{
          padding: 16,
          paddingBottom: 24,
          gap: 16,
        }}
      >
        <View className="gap-1">
          <Text className="text-xl font-bold text-foreground">
            Check extracted details
          </Text>
          <Text className="text-sm text-muted-foreground">
            Correct anything that doesn’t match the bill before confirming.
          </Text>
        </View>

        {review.bill.imageUrl ? (
          <View className="overflow-hidden rounded-2xl border border-border bg-card">
            <Image
              source={{ uri: review.bill.imageUrl }}
              resizeMode="contain"
              style={{ width: "100%", height: 220 }}
              accessibilityLabel="Scanned bill"
            />
          </View>
        ) : null}

        <BillDetailsSection
          draft={review.draft}
          editable={review.editable}
          onChange={review.setField}
        />
        <BillItemsSection
          items={review.draft.items}
          editable={review.editable}
          onAdd={review.addItem}
          onChange={review.setItemField}
          onRemove={review.removeItem}
        />
        <BillTotalsSection
          draft={review.draft}
          editable={review.editable}
          onChange={review.setField}
        />
      </ScrollView>

      <View
        className="border-t border-border bg-background px-4 pt-3"
        style={{ paddingBottom: Math.max(insets.bottom, 12) }}
      >
        {review.validationErrors.map((error, index) => (
          <Text
            key={`${index}-${error}`}
            className="mb-1 text-center text-sm text-destructive"
          >
            {error}
          </Text>
        ))}
        {review.confirm.isError ? (
          <Text className="mb-2 text-center text-sm text-destructive">
            {review.confirm.error.message}
          </Text>
        ) : null}
        {review.editable ? (
          <Pressable
            onPress={review.submit}
            disabled={review.confirm.isPending}
            className={`items-center rounded-xl bg-primary py-4 ${
              review.confirm.isPending ? "opacity-60" : ""
            }`}
          >
            {review.confirm.isPending ? (
              <ActivityIndicator color="#FFFFFF" />
            ) : (
              <Text className="text-base font-bold text-primary-foreground">
                Confirm bill
              </Text>
            )}
          </Pressable>
        ) : (
          <Text className="py-2 text-center font-semibold text-muted-foreground">
            This bill has already been confirmed.
          </Text>
        )}
      </View>
    </View>
  );
}
