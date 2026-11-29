import { redirect } from "next/navigation";
import { pageMetadata } from "@/app/lib/site-metadata";

const pageStructuredData = {
  path: "/men/bladder-cancer/zusduri-bcg",
  title: "Zusduri & BCG for Bladder Cancer in San Antonio",
  description:
    "Advanced bladder cancer treatment options including Zusduri and BCG at The Urology Place in San Antonio.",
} as const;

export const metadata = pageMetadata(pageStructuredData);

export default function ZusduriAndBcgPage() {
  redirect("/men/bladder-cancer/zusduri-bcg-en-block");
}
