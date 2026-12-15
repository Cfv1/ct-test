"use client";

import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";
import { ERROR_MESSAGE } from "@/client/messages";
import { postJson } from "@/client/postJson";
import { API_ROUTE, NOTICE_TONE, ROUTE } from "@/shared/constants";
import type { ErrorCode } from "@/shared/types";
import { Button } from "../ui/Button";
import { Notice } from "../ui/Notice";
import { TextField } from "../ui/TextField";

export function LoginForm() {
  const router = useRouter();
  const [isPending, setIsPending] = useState(false);
  const [error, setError] = useState<ErrorCode | null>(null);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    setIsPending(true);
    setError(null);

    const result = await postJson(API_ROUTE.login, Object.fromEntries(form));
    if (result.ok) {
      router.replace(ROUTE.game);
      return;
    }
    setError(result.error);
    setIsPending(false);
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <TextField label="Email" name="email" type="email" autoComplete="username" required />
      <TextField label="Password" name="password" type="password" autoComplete="current-password" required />
      {error && <Notice tone={NOTICE_TONE.error} message={ERROR_MESSAGE[error]} />}
      <Button type="submit" className="w-full" disabled={isPending}>
        {isPending ? "Logging in…" : "Log in"}
      </Button>
    </form>
  );
}
