import type { Metadata } from "next";
import BusinessSurvey from "./BusinessSurvey";

export const metadata: Metadata = {
  title: { absolute: "Business sentiment survey · KinesisIQ demo" },
  description:
    "Explore simulated survey results, business outlooks and feedback from Toronto businesses.",
  robots: { index: false, follow: false },
};

export default function Page() {
  return <BusinessSurvey />;
}
