"use client";

import { Button } from "@/components/ui/Button";

export default function PlayerError({ reset }: { reset: () => void }) {
  return (
    <div className="space-y-4 text-center">
      <p>Something went wrong.</p>
      <Button onClick={reset}>Try again</Button>
    </div>
  );
}
