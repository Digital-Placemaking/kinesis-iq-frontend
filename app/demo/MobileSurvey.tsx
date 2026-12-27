"use client";

import Link from "next/link";
import { useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Coffee,
  Ticket,
} from "lucide-react";
import SurveyCard from "@/app/components/survey/SurveyCard";
import type { Survey } from "@/lib/types/survey";

const survey: Survey = {
  tenant_id: "demo",
  questions: [
    {
      id: "visit",
      tenant_id: "demo",
      question: "How would you rate your visit to the café?",
      type: "rating_5",
      options: [],
      order_index: 1,
    },
    {
      id: "highlight",
      tenant_id: "demo",
      question: "What did you enjoy most?",
      type: "single_choice",
      options: ["Coffee", "Service", "Atmosphere"],
      order_index: 2,
    },
    {
      id: "return",
      tenant_id: "demo",
      question: "Would you visit us again?",
      type: "yes_no",
      options: [],
      order_index: 3,
    },
  ],
};

const screens = {
  welcome: {
    icon: Coffee,
    title: "How was your visit?",
    description:
      "Try a three-question café survey and redeem a sample coffee coupon. Your answers stay on this device.",
    action: "Start survey",
    next: "survey",
  },
  coupon: {
    icon: Ticket,
    title: "Your coffee coupon",
    description:
      "Thanks for your feedback. Try redeeming this sample code for a free coffee in the demo.",
    action: "Redeem demo coupon",
    next: "redeemed",
  },
  redeemed: {
    icon: CheckCircle2,
    title: "Coupon redeemed",
    description:
      "You’ve completed the mobile survey demo. Start over to try different answers.",
    action: "Start over",
    next: "welcome",
  },
} as const;

type Step = keyof typeof screens | "survey";

export default function MobileSurvey() {
  const [step, setStep] = useState<Step>("welcome");
  const screen = step === "survey" ? null : screens[step];

  return (
    <div className="w-full max-w-sm">
      <div className="mb-6 flex items-center justify-between text-sm">
        <Link
          href="/demo/index"
          className="inline-flex items-center gap-2 hover:text-[var(--text-accent)]"
        >
          <ArrowLeft size={16} aria-hidden /> All demos
        </Link>
        <span className="text-[var(--soft)]">Mobile survey demo</span>
      </div>
      {screen ? (
        <section
          className="rounded-2xl border border-white/15 bg-[#0c192a] px-6 py-10 text-center"
          aria-live="polite"
        >
          <screen.icon
            className="mx-auto mb-6 text-[var(--text-accent)]"
            size={44}
            aria-hidden
          />
          <h1 className="!text-3xl">{screen.title}</h1>
          <p>{screen.description}</p>
          {step === "coupon" && (
            <div className="mt-6 rounded-lg border border-dashed border-white/40 py-4 font-mono text-xl tracking-widest">
              DEMO-COFFEE
            </div>
          )}
          <button
            type="button"
            className="kiq-button mt-8 w-full"
            onClick={() => setStep(screen.next)}
          >
            {screen.action} <ArrowRight size={18} aria-hidden />
          </button>
        </section>
      ) : (
        <SurveyCard
          survey={survey}
          tenantSlug="demo"
          couponId={null}
          email={null}
          onDemoSubmit={() => setStep("coupon")}
        />
      )}
    </div>
  );
}
