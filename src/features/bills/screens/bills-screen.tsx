import { useRouter } from "expo-router";
import { useEffect, useState } from "react";
import {
  ActivityIndicator,
  FlatList,
  Pressable,
  RefreshControl,
  Text,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { BillCard } from "../components/bill-card";
import { StatusTabs } from "../components/status-tabs";
import { useBills } from "../hooks/use-bills";
import { StatusFilter } from "../types/bill.type";

export default function BillsScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();

  const [status, setStatus] = useState<StatusFilter>("pending");
  const [refreshing, setRefreshing] = useState(false);
  const [counts, setCounts] = useState<{
    pending: number;
    confirmed: number;
  }>();

  const query = useBills(status);
  const bills = query.data?.pages.flatMap((page) => page.bills) ?? [];

  // Keep the last known counts so the tab labels don't flicker while switching
  const first = query.data?.pages[0];
  useEffect(() => {
    if (first)
      setCounts({ pending: first.pending, confirmed: first.confirmed });
  }, [first]);

  const onRefresh = async () => {
    setRefreshing(true);
    await query.refetch();
    setRefreshing(false);
  };

  return (
    <View className="flex-1 bg-background" style={{ paddingTop: insets.top }}>
      <View className="gap-4 px-5 pb-3 pt-4">
        <Text className="text-2xl font-bold text-foreground">Bills</Text>
        <StatusTabs
          value={status}
          onChange={setStatus}
          pending={counts?.pending}
          confirmed={counts?.confirmed}
        />
      </View>

      {query.isPending ? (
        <View className="flex-1 items-center justify-center">
          <ActivityIndicator />
        </View>
      ) : query.isError ? (
        <View className="flex-1 items-center justify-center gap-3 px-8">
          <Text className="text-center text-destructive">
            {query.error.message}
          </Text>
          <Pressable
            onPress={() => query.refetch()}
            className="rounded-xl bg-primary px-5 py-3"
          >
            <Text className="font-semibold text-primary-foreground">
              Try again
            </Text>
          </Pressable>
        </View>
      ) : (
        <FlatList
          data={bills}
          keyExtractor={(bill) => String(bill.id)}
          renderItem={({ item }) => (
            <BillCard
              bill={item}
              onPress={() =>
                router.push({
                  pathname: "/bills/[id]",
                  params: { id: String(item.id) },
                })
              }
            />
          )}
          contentContainerStyle={{
            paddingHorizontal: 20,
            paddingBottom: 24,
            flexGrow: 1,
          }}
          refreshControl={
            <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
          }
          onEndReached={() => {
            if (query.hasNextPage && !query.isFetchingNextPage) {
              query.fetchNextPage();
            }
          }}
          onEndReachedThreshold={0.5}
          ListEmptyComponent={
            <View className="flex-1 items-center justify-center px-8">
              <Text className="text-center text-muted-foreground">
                {status === "pending"
                  ? "Nothing to review. Scan a bill to get started."
                  : "No confirmed bills yet."}
              </Text>
            </View>
          }
          ListFooterComponent={
            query.isFetchingNextPage ? (
              <View className="py-4">
                <ActivityIndicator />
              </View>
            ) : undefined
          }
        />
      )}
    </View>
  );
}
