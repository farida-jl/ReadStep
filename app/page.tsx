import type { Metadata } from "next";
import { HomeDashboard } from "@/components/HomeDashboard";

export const metadata: Metadata = {
  title: "Word Builder",
};

export default function HomePage() {
  return <HomeDashboard />;
}
