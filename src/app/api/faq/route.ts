import { FAQ_ITEMS } from "@/lib/faq";

export async function GET() {
  return Response.json({
    demo: true,
    source: "next-app",
    items: FAQ_ITEMS,
  });
}
