"use client";

import { useState } from "react";
import Reveal from "./Reveal";

const faqs = [
  {
    q: "WHO CAN USE SAFETYNET?",
    a: "SAFETYNET IS DESIGNED EXCLUSIVELY FOR INDIVIDUALS WITH A VERIFIABLE SOURCE OF INCOME. USERS MUST CONFIRM THEIR EMPLOYMENT OR INCOME DETAILS DURING ONBOARDING.",
  },
  {
    q: "HOW IS SAFETYNET DIFFERENT FROM OTHER SAVINGS APPS?",
    a: "SAFETYNET ENFORCES DISCIPLINED SAVING THROUGH CONTROLLED WITHDRAWALS, LOCKED RETIREMENT FUNDS, AND STRUCTURED RULES DESIGNED FOR LONG-TERM STABILITY.",
  },
  {
    q: "HOW DO WITHDRAWALS WORK?",
    a: "WITHDRAWALS ARE ONLY ALLOWED DURING PREDEFINED WINDOWS EACH MONTH. THIS HELPS PREVENT IMPULSIVE SPENDING WHILE MAINTAINING NECESSARY ACCESS.",
  },
  {
    q: "IS THE $15 SUBSCRIPTION REQUIRED?",
    a: "YES. SAFETYNET OPERATES ON A FLAT $15 MONTHLY SUBSCRIPTION THAT UNLOCKS ALL FEATURES INCLUDING SAVINGS, RETIREMENT PLANNING, ANALYTICS, AND SUPPORT.",
  },
  {
    q: "CAN I ACCESS RETIREMENT FUNDS EARLY?",
    a: "NO. RETIREMENT FUNDS REMAIN LOCKED UNTIL MATURITY BASED ON THE RETIREMENT AGE YOU SET, ENSURING TRUE LONG-TERM FINANCIAL SECURITY.",
  },
];

export default function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section className="relative py-15 z-10 mb-20 px-4 bg-white">
      <div className="max-w-4xl mx-auto">

        {/* Header */}
        <Reveal>
          <p className="text-center text-sm font-medium text-violet-600">
            Support
          </p>
        </Reveal>

        <Reveal>
          <h2 className="mt-2 text-2xl md:text-3xl font-semibold text-center text-gray-900">
            FREQUENTLY ASKED QUESTIONS
          </h2>
        </Reveal>

        <Reveal>
          <p className="mt-3 text-center text-gray-600">
            Everything you need to know about SafetyNet and billing.
          </p>
        </Reveal>

        {/* FAQ list */}
        <div className="mt-14 border-t px-5 border-gray-200">
          {faqs.map((item, i) => {
            const isOpen = openIndex === i;

            return (
              <div key={i} className="border-b border-gray-200">
                <button
                  onClick={() => setOpenIndex(isOpen ? null : i)}
                  className="w-full flex items-center justify-between py-5 text-left group"
                >
                  <span className="text-sm md:text-base font-medium text-gray-900">
                    {item.q}
                  </span>

                  {/* Chevron */}
                  <span
                    className={`
                      ml-4 flex h-8 w-8 items-center justify-center
                      rounded-full
                      text-gray-600
                      transition-all duration-300
                      ${isOpen ? "rotate-180 text-violet-600" : "group-hover:text-gray-900"}
                    `}
                  >
                   ⌵
                  </span>
                </button>

                {/* Answer */}
                <div
                  className={`
                    grid overflow-hidden transition-all duration-300 ease-in-out
                    ${isOpen ? "grid-rows-[1fr] pb-5" : "grid-rows-[0fr]"}
                  `}
                >
                  <div className="overflow-hidden">
                    <p className="text-sm text-gray-600 leading-relaxed max-w-3xl">
                      {item.a}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

      

      </div>
    </section>
  );
}
