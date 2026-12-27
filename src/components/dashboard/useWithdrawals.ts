import { useCallback } from "react";
import { usePublisherMock } from "./mock-store";
import { createWithdrawal } from "@/lib/withdrawals";

/** Wallet, requests and policy from the one loaded account snapshot, refreshed after each submission. */
export function useWithdrawals(userId: string | null | undefined) {
  const { snapshot, reload, busy } = usePublisherMock();
  const available = snapshot.totals.availableBalance;
  const reserved = snapshot.totals.pendingPayout;
  const submit = useCallback(async (input: { amount: number; paymentMethod: string; invoice: File | null }) => {
    if (!userId) throw new Error("You need to be signed in to request a withdrawal.");
    const created = await createWithdrawal(input);
    // The request is saved; a failed refresh must not report the submission as failed.
    await reload().catch(() => undefined);
    return created;
  }, [userId, reload]);
  return { requests: snapshot.withdrawals, loading: busy && !snapshot.loaded.includes("withdrawals"), error: null as string | null, reload, reserved, available, withdrawable: available + reserved, policy: snapshot.payoutPolicy, submit };
}
