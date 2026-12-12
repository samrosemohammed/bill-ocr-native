import { apiJson } from "@/lib/api";
import { File } from "expo-file-system";
import { UploadResult } from "../types/scan.type";

export const scanService = {
  async uploadBillImage(uri: string, signal?: AbortSignal) {
    const file = new File(uri);

    const form = new FormData();
    form.append("file", file);

    return apiJson<UploadResult>("/api/bills", {
      method: "POST",
      body: form,
      signal,
    });
  },
};
