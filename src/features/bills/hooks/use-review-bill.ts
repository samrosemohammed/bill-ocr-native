import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useRouter } from "expo-router";
import { useEffect, useRef, useState } from "react";

import {
  ReviewSchema,
  type ReviewInput,
} from "../schemas/review.schema";
import { billService } from "../services/bill.service";
import type {
  ReviewBillDraft,
  ReviewBillDraftField,
  ReviewBillDraftItem,
} from "../types/review-bill.type";

const initialDraft: ReviewBillDraft = {
  vendorName: "",
  vendorPan: "",
  billNumber: "",
  billDate: "",
  subTotal: "",
  vat: "",
  total: "",
  items: [],
};

const asText = (value: string | number | null | undefined) =>
  value === null || value === undefined ? "" : String(value);

export function useReviewBill(id: number, enabled: boolean) {
  const router = useRouter();
  const queryClient = useQueryClient();
  const [draft, setDraft] = useState<ReviewBillDraft>(initialDraft);
  const [validationErrors, setValidationErrors] = useState<string[]>([]);
  const nextItemKey = useRef(0);

  const query = useQuery({
    queryKey: ["bill", id],
    queryFn: () => billService.getBill(id),
    enabled,
  });
  const bill = query.data?.bill;

  useEffect(() => {
    if (!bill) return;
    setDraft({
      vendorName: asText(bill.vendorName),
      vendorPan: asText(bill.vendorPan),
      billNumber: asText(bill.billNumber),
      billDate: asText(bill.billDateBs),
      subTotal: asText(bill.subTotal),
      vat: asText(bill.vat),
      total: asText(bill.total),
      items: bill.items.map((item, index) => ({
        key: `item-${index}`,
        name: asText(item.itemName),
        qty: asText(item.quantity),
        rate: asText(item.unitPrice),
        amount: asText(item.totalPrice),
      })),
    });
  }, [bill]);

  const confirm = useMutation({
    mutationFn: (review: ReviewInput) => billService.confirmBill(id, review),
    onSuccess: async () => {
      await Promise.all([
        queryClient.invalidateQueries({ queryKey: ["bill", id] }),
        queryClient.invalidateQueries({ queryKey: ["bills"] }),
      ]);
      router.back();
    },
  });

  const clearErrors = () => {
    setValidationErrors([]);
    confirm.reset();
  };

  const setField = (field: ReviewBillDraftField, value: string) => {
    clearErrors();
    setDraft((current) => ({ ...current, [field]: value }));
  };

  const setItemField = (
    key: string,
    field: keyof Omit<ReviewBillDraftItem, "key">,
    value: string,
  ) => {
    clearErrors();
    setDraft((current) => ({
      ...current,
      items: current.items.map((item) =>
        item.key === key ? { ...item, [field]: value } : item,
      ),
    }));
  };

  const addItem = () => {
    clearErrors();
    const key = `new-item-${nextItemKey.current++}`;
    setDraft((current) => ({
      ...current,
      items:
        current.items.length < 200
          ? [
              ...current.items,
              { key, name: "", qty: "1", rate: "0", amount: "0" },
            ]
          : current.items,
    }));
  };

  const removeItem = (key: string) => {
    clearErrors();
    setDraft((current) => ({
      ...current,
      items: current.items.filter((item) => item.key !== key),
    }));
  };

  const submit = () => {
    const review = {
      ...draft,
      items: draft.items.map(({ key: _key, ...item }) => item),
    };
    const parsed = ReviewSchema.safeParse(review);
    if (!parsed.success) {
      confirm.reset();
      setValidationErrors(parsed.error.issues.map((issue) => issue.message));
      return;
    }

    setValidationErrors([]);
    confirm.mutate(parsed.data);
  };

  return {
    bill,
    query,
    draft,
    validationErrors,
    editable: bill?.status === "PENDING_REVIEW",
    confirm,
    setField,
    setItemField,
    addItem,
    removeItem,
    submit,
  };
}
