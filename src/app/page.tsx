import { redirect } from "next/navigation";
import { ROUTE } from "@/shared/constants";

export default function HomePage() {
  redirect(ROUTE.game);
}
