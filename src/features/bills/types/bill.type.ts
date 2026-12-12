export type BillStatus = "PENDING_REVIEW" | "CONFIRMED";
export type StatusFilter = "pending" | "confirmed";

export type BillListItem = {
  id: number;
  status: BillStatus;
  imageUrl: string;
  vendorName: string | null;
  billNumber: string | null;
  billDateBs: string | null;
  total: string | null; // numeric values arrive as strings
  createdAt: string;
};

export type BillsPage = {
  pending: number;
  confirmed: number;
  page: number;
  limit: number;
  total: number;
  totalPages: number;
  bills: BillListItem[];
};

export type BillDetailItem = {
  id: number;
  itemName: string | null;
  quantity: string | number | null;
  unitPrice: string | number | null;
  totalPrice: string | number | null;
};

export type BillDetail = {
  id: number;
  status: BillStatus;
  imageUrl: string;
  vendorName: string | null;
  vendorPan: string | null;
  billNumber: string | null;
  billDateBs: string | null;
  billDateAd: string | null;
  subTotal: string | number | null;
  vat: string | number | null;
  total: string | number | null;
  items: BillDetailItem[];
};

