import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useRef } from "react";
import { scanService } from "../services/scan.service";

const TIMEOUT_MS = 120_000;

export function useUploadBill() {
  const queryClient = useQueryClient();
  const controller = useRef<AbortController | null>(null);

  const mutation = useMutation({
    mutationFn: async (uri: string) => {
      const ac = new AbortController();
      controller.current = ac;
      const timer = setTimeout(() => ac.abort(), TIMEOUT_MS);
      try {
        return await scanService.uploadBillImage(uri, ac.signal);
      } finally {
        clearTimeout(timer);
        controller.current = null;
      }
    },
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["bills"] }),
  });

  return { ...mutation, cancel: () => controller.current?.abort() };
}
