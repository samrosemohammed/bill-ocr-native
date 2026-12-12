import type { ReviewInput } from "../schemas/review.schema";

export type ReviewBillDraftItem = ReviewInput["items"][number] & {
  key: string;
};
export type ReviewBillDraft = Omit<ReviewInput, "items"> & {
  items: ReviewBillDraftItem[];
};
export type ReviewBillDraftField = Exclude<keyof ReviewBillDraft, "items">;
