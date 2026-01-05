"use client";

import Reveal from "./Reveal";
import {
  Hourglass,
  Lock,
  BadgeCheck,
  CreditCard,
  Target,
  Eye,
} from "lucide-react";

export default function FeaturedSafetynet() {
  return (
    <section className="relative z-10 px-4 py-20 bg-violet-50/40 overflow-hidden">
      <div className="max-w-6xl mx-auto">

        {/* Pill */}
        <Reveal>
          <div className="flex justify-center">
            <span className="px-4 py-1 text-xs font-semibold uppercase
              bg-violet-100 text-violet-600 rounded-full tracking-wide">
              Why Safetynet
            </span>
          </div>
        </Reveal>

        {/* Heading */}
        <Reveal>
          <h2 className="mt-6 text-3xl md:text-4xl font-semibold
            text-center text-gray-900">
            TheSafetyNet. <span className="text-violet-600">Features.</span>.
          </h2>
        </Reveal>

        {/* Description */}
        <Reveal>
          <p className="mt-4 text-center text-gray-600 max-w-2xl mx-auto">
            Safetynet is built to remove impulse, enforce structure,
            and help disciplined earners build long-term financial confidence.
          </p>
        </Reveal>

        {/* Cards */}
        <div className=" mt-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">

          <FeatureCard
            icon={<Hourglass size={20} />}
            title="Disciplined Savings"
            text="Rule-based saving systems prevent impulsive withdrawals and help users stay financially consistent."
          />

          <FeatureCard
            icon={<BadgeCheck size={20} />}
            title="Income Verified Access"
            text="Only users with verified income sources can join, improving trust and long-term outcomes enables trust and healthy relationship."
          />

          <FeatureCard
            icon={<Target size={20} />}
            title="Goal Oriented System"
            text="Create multiple savings and retirement goals with clear timelines and progress tracking for secure retirement."
          />

          <FeatureCard
            icon={<Lock size={20} />}
            title="Locked Retirement"
            text="Retirement funds remain locked until maturity, ensuring true long-term financial security and secure future of individual."
          />

          <FeatureCard
            icon={<CreditCard size={20} />}
            title="Simple Pricing"
            text="A flat 15$ subscription model with no hidden fees or commissions access all feature of TheSafetyNet."
          />

          <FeatureCard
            icon={<Eye size={20} />}
            title="Full Transparency"
            text="Every rule, transaction, and timeline is fully visible for complete user confidence and logs of every payment done by user ."
          />

        </div>
      </div>
    </section>
  );
}

/* ---------------- Feature Card ---------------- */

function FeatureCard({
  icon,
  title,
  text,
}: {
  icon: React.ReactNode;
  title: string;
  text: string;
}) {
  return (
    <Reveal>
      <div className="
        bg-white rounded-2xl p-8 border border-violet-100
        hover:-translate-y-2 transition-transform duration-300
      ">
        {/* Icon */}
        <div className="h-10 w-10 rounded-lg bg-violet-100 text-violet-600
          flex items-center justify-center mb-6">
          {icon}
        </div>

        {/* Title */}
        <h3 className="text-base font-semibold text-gray-900 mb-2">
          {title}
        </h3>

        {/* Text */}
        <p className="text-sm text-gray-600 leading-relaxed">
          {text}
        </p>
      </div>
    </Reveal>
  );
}
