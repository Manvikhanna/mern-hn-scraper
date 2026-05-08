import { runStartupScrape } from "@/lib/startup";

export async function register() {
  await runStartupScrape();
}
