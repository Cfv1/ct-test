"use client";

import { useRouter } from "next/navigation";
import { useRef, useState, useTransition } from "react";
import { API_ERROR, ROUTE } from "@/shared/constants";
import { postJson } from "./postJson";

type UnconfirmedRequest = {
  intent: string;
  idempotencyKey: string;
};

export function useMoneyAction() {
  const router = useRouter();
  const [isSending, setIsSending] = useState(false);
  const [isRefreshing, startRefresh] = useTransition();
  const isLocked = useRef(false);
  const unconfirmed = useRef<UnconfirmedRequest | null>(null);

  function refresh() {
    startRefresh(() => router.refresh());
  }

  async function send<T>(url: string, payload: object, { holdRefresh = false } = {}) {
    if (isLocked.current) return null;
    isLocked.current = true;
    setIsSending(true);

    const intent = JSON.stringify([url, payload]);
    const idempotencyKey =
      unconfirmed.current?.intent === intent
        ? unconfirmed.current.idempotencyKey
        : createKey();
    unconfirmed.current = { intent, idempotencyKey };

    const result = await postJson<T>(url, { ...payload, idempotencyKey });
    const isAnswered = result.ok || result.error !== API_ERROR.network;
    if (isAnswered) unconfirmed.current = null;

    isLocked.current = false;
    setIsSending(false);

    if (!result.ok && result.error === API_ERROR.unauthorized) {
      router.replace(ROUTE.login);
    } else if (!(result.ok && holdRefresh)) {
      refresh();
    }
    return result;
  }

  return { send, refresh, isPending: isSending || isRefreshing };
}

function createKey() {
  return crypto.getRandomValues(new Uint32Array(4)).join("-");
}
