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

export default function LovedByDisciplinedSavers() {
  return (
    <section className="relative z-10 px-4 py-12 bg-violet-50/40 overflow-hidden">
      <div className="max-w-6xl mx-auto">

        {/* Heading */}
        <Reveal>
          <h2 className="text-2xl md:text-3xl font-semibold text-center text-gray-900 uppercase tracking-wide">
            Loved by disciplined savers
          </h2>
        </Reveal>

        <Reveal>
          <p className="mt-4 text-center text-gray-600 max-w-2xl mx-auto">
            Safetynet is designed to remove impulse, enforce structure,
            and build long-term financial confidence.
          </p>
        </Reveal>

        {/* Cards Grid (FIXED) */}
        <div className="mt-20 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 items-stretch">

          <FeatureCard
            text="Safetynet enforces structured saving rules that prevent impulsive withdrawals and help users build consistent financial habits over time."
            title="Disciplined savings"
            subtitle="Rule-based system"
            icon={<Hourglass size={18} />}
          />

          <FeatureCard
            text="Only individuals with verified income sources are allowed to use Safetynet, improving reliability and long-term savings outcomes."
            title="Income-based access"
            subtitle="Verified eligibility"
            icon={<BadgeCheck size={18} />}
          />

          <FeatureCard
            text="Users can create multiple savings and retirement goals with clearly defined progress indicators and completion timelines."
            title="Goal-oriented system"
            subtitle="Progress tracking"
            icon={<Target size={18} />}
          />

          <FeatureCard
            text="Retirement funds are locked until maturity, ensuring true long-term financial security and preventing early withdrawals."
            title="Locked retirement"
            subtitle="Long-term protection"
            icon={<Lock size={18} />}
          />

          <FeatureCard
            text="A simple flat subscription model provides full access to all features with no hidden fees or commissions."
            title="Simple subscription"
            subtitle="Transparent pricing"
            icon={<CreditCard size={18} />}
          />

          <FeatureCard
            text="Every transaction, rule, and timeline is clearly visible, ensuring complete transparency and user confidence."
            title="Full transparency"
            subtitle="Clear visibility"
            icon={<Eye size={18} />}
          />

        </div>
      </div>
    </section>
  );
}

/* ---------------- Feature Card ---------------- */

function FeatureCard({
  text,
  title,
  subtitle,
  icon,
}: {
  text: string;
  title: string;
  subtitle: string;
  icon: React.ReactNode;
}) {
  return (
    <Reveal>
      <div
        className="
          bg-white rounded-xl p-6 border border-violet-100
          transition-transform duration-300 hover:-translate-y-2
          h-full flex flex-col justify-between
        "
      >
        <p className="text-sm text-gray-700 leading-relaxed">
          {text}
        </p>

        <div className="mt-6 flex items-center justify-between">
          <div>
            <p className="text-sm font-semibold text-gray-900 uppercase">
              {title}
            </p>
            <p className="text-xs text-gray-500 uppercase">
              {subtitle}
            </p>
          </div>

          <div className="h-9 w-9 rounded-full bg-violet-100 text-violet-600
                          flex items-center justify-center">
            {icon}
          </div>
        </div>
      </div>
    </Reveal>
  );
}
