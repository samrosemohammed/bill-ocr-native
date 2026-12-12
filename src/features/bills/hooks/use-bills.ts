import { useInfiniteQuery } from "@tanstack/react-query";

import { billService } from "../services/bill.service";
import { StatusFilter } from "../types/bill.type";

export function useBills(status: StatusFilter) {
  return useInfiniteQuery({
    queryKey: ["bills", status],
    queryFn: ({ pageParam }) => billService.getBills(status, pageParam),
    initialPageParam: 1,
    getNextPageParam: (last) =>
      last.page < last.totalPages ? last.page + 1 : undefined,
  });
}
