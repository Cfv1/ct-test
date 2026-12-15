import { redirect } from "next/navigation";
import { Card } from "@/components/ui/Card";
import { LoginForm } from "@/components/auth/LoginForm";
import { Logo } from "@/components/layout/Logo";
import { getSessionPlayer } from "@/server/session";
import { ROUTE } from "@/shared/constants";

export default async function LoginPage() {
  if (await getSessionPlayer()) redirect(ROUTE.game);

  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-6 p-4">
      <Logo />
      <Card>
        <h1 className="mb-4 font-heading text-2xl">Log in</h1>
        <LoginForm />
      </Card>
    </main>
  );
}
