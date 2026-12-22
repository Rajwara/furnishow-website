import type { Metadata } from "next";
import HomeV2 from "@/components/home-v2/HomeV2";

export const metadata: Metadata = {
  title: "Home v2",
  description: "Handcrafted sofas, chairs, beds and tables from Furnishow.",
  robots: { index: false, follow: false },
};

export default function HomeV2Page() {
  return <HomeV2 />;
}
