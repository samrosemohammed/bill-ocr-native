import {
  QueryClient,
  QueryClientProvider,
  focusManager,
} from "@tanstack/react-query";
import { useEffect, useState, type PropsWithChildren } from "react";
import { AppState } from "react-native";

import { ApiError } from "@/lib/api";
import { authClient } from "@/lib/auth-client";

export function QueryProvider({ children }: PropsWithChildren) {
  const [client] = useState(
    () =>
      new QueryClient({
        defaultOptions: {
          queries: {
            staleTime: 30_000,
            retry: (failureCount, error) => {
              // Don't retry 4xx answers, they won't change
              if (
                error instanceof ApiError &&
                error.status >= 400 &&
                error.status < 500
              ) {
                return false;
              }
              return failureCount < 2;
            },
          },
        },
      }),
  );

  // Refetch when the app comes back to the foreground
  useEffect(() => {
    const sub = AppState.addEventListener("change", (state) => {
      focusManager.setFocused(state === "active");
    });
    return () => sub.remove();
  }, []);

  // Never show one person's cached bills to the next person who signs in
  const { data: session } = authClient.useSession();
  const signedIn = !!session;
  useEffect(() => {
    if (!signedIn) client.clear();
  }, [signedIn, client]);

  return <QueryClientProvider client={client}>{children}</QueryClientProvider>;
}
