import { apiRequest } from "./api-client";
export const MAX_INVOICE_BYTES = 5 * 1024 * 1024;
export const INVOICE_ACCEPT = "application/pdf,image/jpeg,image/png";

export type WithdrawalStatus = "pending" | "under_review" | "approved" | "processing" | "paid" | "rejected";
export type WithdrawalRequest = {
  id: string;
  requestRef: string;
  amount: number;
  paymentMethod: string;
  invoicePath: string | null;
  invoiceName: string | null;
  status: WithdrawalStatus;
  rejectionReason: string | null;
  createdAt: string;
};
export const STATUS_FLOW: WithdrawalStatus[] = ["pending", "under_review", "approved", "processing", "paid"];
export const STATUS_LABEL: Record<WithdrawalStatus, string> = { pending: "Pending", under_review: "Under Review", approved: "Approved", processing: "Processing", paid: "Paid", rejected: "Rejected" };
export const STATUS_TONE: Record<WithdrawalStatus, "warn" | "brand" | "success" | "danger"> = { pending: "warn", under_review: "warn", approved: "brand", processing: "brand", paid: "success", rejected: "danger" };

export type WithdrawalRow = {
  id: string;
  request_ref: string;
  amount: number | string;
  payment_method: string;
  invoice_path: string | null;
  invoice_name: string | null;
  status: WithdrawalStatus;
  rejection_reason: string | null;
  created_at: string;
};
export const toRequest = (row: WithdrawalRow): WithdrawalRequest => ({ id: row.id, requestRef: row.request_ref, amount: Number(row.amount), paymentMethod: row.payment_method, invoicePath: row.invoice_path, invoiceName: row.invoice_name, status: row.status, rejectionReason: row.rejection_reason, createdAt: row.created_at });

export function validateAmount(amount: number, available: number, minimum: number, maximum: number | null) {
  if (!Number.isFinite(amount) || amount <= 0) return "Enter a withdrawal amount.";
  if (amount < minimum) return `Minimum withdrawal is ₹${minimum.toLocaleString("en-IN")}.`;
  if (maximum !== null && amount > maximum) return `Maximum withdrawal is ₹${maximum.toLocaleString("en-IN")}.`;
  if (amount > available) return "Amount exceeds your available balance.";
  return null;
}
export function validateInvoice(file: File | null) {
  if (!file) return null;
  if (!INVOICE_ACCEPT.split(",").includes(file.type)) return "Upload a PDF, JPG or PNG file.";
  if (file.size > MAX_INVOICE_BYTES) return "File is larger than 5 MB.";
  return null;
}

/** Sends one withdrawal request; the caller refreshes the shared account snapshot afterwards. */
export async function createWithdrawal({ amount, paymentMethod, invoice }: { amount: number; paymentMethod: string; invoice: File | null }) {
  let body: FormData | Record<string, unknown> = { amount, payment_method: paymentMethod };
  if (invoice) {
    const form = new FormData();
    form.set("amount", String(amount));
    form.set("payment_method", paymentMethod);
    form.set("invoice", invoice);
    body = form;
  }
  return toRequest(await apiRequest<WithdrawalRow>("/withdrawals", { method: "POST", body }));
}

export async function invoiceUrl(_path: string): Promise<string> {
  throw new Error("The Express API does not expose invoice downloads yet.");
}
