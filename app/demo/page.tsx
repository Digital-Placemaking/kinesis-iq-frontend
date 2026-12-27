import type { Metadata } from "next";
import MobileSurvey from "./MobileSurvey";

export const metadata: Metadata = {
  title: "Mobile survey demo",
  description: "Try a café survey and redeem a sample coupon.",
  robots: { index: false, follow: false },
};

export default function MobileDemoPage() {
  return (
    <main
      id="main"
      className="kiq mobile-theme flex min-h-[calc(100svh-81px)] flex-col items-center justify-center px-3 py-6"
    >
      <MobileSurvey />
    </main>
  );
}
