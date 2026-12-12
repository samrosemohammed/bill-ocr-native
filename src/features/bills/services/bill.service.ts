import { apiJson } from "@/lib/api";
import type { ReviewInput } from "../schemas/review.schema";
import type { BillDetail, BillsPage, StatusFilter } from "../types/bill.type";

export const PAGE_SIZE = 20; // the server accepts 10, 20, 50 or 100

export const billService = {
  async getBills(status: StatusFilter, page: number) {
    return apiJson<BillsPage>(
      `/api/bills?status=${status}&page=${page}&limit=${PAGE_SIZE}`,
    );
  },
  async getBill(id: number) {
    return apiJson<{ bill: BillDetail }>(`/api/bills/${id}`);
  },
  async confirmBill(id: number, review: ReviewInput) {
    return apiJson<{ success: true }>(`/api/bills/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(review),
    });
  },
};
