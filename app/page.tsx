import Navbar from "./components/Navbar";
import Reveal from "./components/Reveal";
import BackgroundBlobs from "./components/BackgroundBlobs";
import Fotter from "./components/Fotter";
import FAQSection from "./components/Faq";
import Subscription from "./components/Subsription";
import { FileText, Repeat, CreditCard, Landmark, TrendingUp } from "lucide-react";
import FeaturedSafetynet from "./components/LovedByDisciplinedSavers";

export default function Home() {
  return (
    <main className="relative min-h-screen bg-white overflow-hidden">
      <BackgroundBlobs />
      <Navbar />

      {/* HERO */}
      <section className="relative z-10 px-4 pt-12 md:pt-36 pb-24">
        <div className="max-w-6xl mx-auto text-center">

          <Reveal>
            <h1 className="text-4xl md:text-5xl xl:text-6xl font-semibold text-gray-900 leading-tight">
              SAVE WITH DISCIPLINE
              <br />
              AND RETIRE WITH CONFIDENCE
            </h1>
          </Reveal>

          <Reveal>
            <p className="mt-6 text-base md:text-lg text-gray-600 max-w-2xl mx-auto">
              theSafetyNet is a subscription-based savings and retirement platform
              built for working professionals who want structure, control,
              and long-term financial clarity.
            </p>
          </Reveal>

          <Reveal>
            <div className="mt-8 flex justify-center gap-4">
              <a href="/signup" className="px-6 py-3 rounded-md text-sm font-medium text-white bg-brand">
                Get started
              </a>
              <a href="/about" className="px-6 py-3 rounded-md text-sm font-medium border border-gray-300 text-gray-700 hover:bg-gray-100 transition">
                Learn more
              </a>
            </div>
          </Reveal>

          <Reveal>
            <div className="mt-16 rounded-2xl border border-gray-200 bg-white/80 shadow-xl p-4 sm:p-8 text-left w-full max-w-4xl mx-auto">

              <div className="mb-6 flex items-start justify-between gap-4">
                <div>
                  <h2 className="text-lg sm:text-2xl font-semibold text-gray-900">Welcome, Alex Johnson 👋</h2>
                  <p className="text-gray-400 text-xs sm:text-sm mt-1">alex@example.com</p>
                </div>
                <div className="rounded-lg px-3 py-2 text-xs sm:text-sm font-medium text-white cursor-default whitespace-nowrap bg-brand">
                  Log out
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-6">
                {[
                  ["Total Balance", "$5,650"],
                  ["Monthly Savings", "$260"],
                  ["Goal Progress", "72%"],
                ].map(([label, value]) => (
                  <div key={label} className="rounded-xl border border-gray-100 bg-gray-50 p-4">
                    <p className="text-xs text-gray-500">{label}</p>
                    <p className="mt-2 text-xl sm:text-2xl font-semibold text-gray-900">{value}</p>
                  </div>
                ))}
              </div>

              <div className="rounded-xl border border-gray-100 bg-gray-50 p-4 sm:p-5">
                <p className="text-sm font-semibold text-gray-800 mb-4">Recent Activity</p>
                {[
                  ["Salary credited", "+ $2,000"],
                  ["Savings deposit", "- $400"],
                  ["Emergency withdrawal", "- $150"],
                ].map(([label, amount]) => (
                  <div key={label} className="flex justify-between items-center text-xs sm:text-sm py-2 border-b border-gray-100 last:border-0">
                    <span className="text-gray-600">{label}</span>
                    <span className="text-brand font-medium">{amount}</span>
                  </div>
                ))}
              </div>

            </div>
          </Reveal>

        </div>
      </section>

      <Subscription />
      <FeaturedSafetynet />

      {/* HOW IT WORKS */}
      <section className="relative z-10 px-4 mb-20 overflow-hidden bg-brand/5">
        <div className="max-w-6xl mx-auto">

          <Reveal>
            <h2 className="text-xl sm:text-2xl md:text-3xl font-semibold text-center text-gray-900 uppercase tracking-wide">
              How Safetynet <span className="text-brand">Works..</span>
            </h2>
          </Reveal>

          <Reveal>
            <p className="mt-4 text-center text-gray-600 max-w-3xl mx-auto text-sm sm:text-base">
              Safetynet is a structured savings and retirement system built
              exclusively for individuals with consistent income. It prioritizes
              discipline, transparency, and long-term financial stability.
            </p>
          </Reveal>

          <div className="mt-20 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 items-stretch">
            {[
              {
                Icon: FileText,
                title: "Eligibility & target users",
                sub: "Verified onboarding",
                body: "Safetynet is designed for individuals with active jobs or verifiable income sources. During onboarding, users must confirm employment or income details.",
              },
              {
                Icon: Repeat,
                title: "Disciplined savings",
                sub: "Controlled withdrawals",
                body: "Users can create multiple savings goals with defined targets. Withdrawals are permitted only during fixed monthly windows.",
              },
              {
                Icon: CreditCard,
                title: "Subscription access",
                sub: "One plan, full access",
                body: "Access to Safetynet requires a simple flat $15 monthly subscription, unlocking all features.",
              },
              {
                Icon: Landmark,
                title: "Retirement planning",
                sub: "Long-term lock-in",
                body: "Retirement savings remain locked until maturity, ensuring true long-term financial security.",
              },
              {
                Icon: TrendingUp,
                title: "Progress visibility",
                sub: "Clear forecasts",
                body: "Progress timelines, remaining years, and forecasts are shown clearly to keep users informed.",
              },
            ].map(({ Icon, title, sub, body }) => (
              <Reveal key={title}>
                <div className="bg-white rounded-xl p-6 border border-brand/20 h-full flex flex-col justify-between transition-transform duration-300 hover:-translate-y-2">
                  <p className="text-sm text-gray-700 leading-relaxed">{body}</p>
                  <div className="mt-6 flex items-center justify-between">
                    <div>
                      <p className="text-sm font-semibold text-gray-900 uppercase">{title}</p>
                      <p className="text-xs text-gray-500 uppercase">{sub}</p>
                    </div>
                    <div className="h-9 w-9 rounded-full flex items-center justify-center bg-brand/15 text-brand">
                      <Icon size={18} />
                    </div>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>

        </div>
      </section>

      {/* REFERRALS */}
      <section className="relative z-10 px-6 mb-20">
        <div className="max-w-6xl mx-auto">

          <div className="max-w-4xl mx-auto text-center bg-white/70 backdrop-blur rounded-3xl px-8 py-14">
            <span className="inline-flex items-center mb-4 px-4 py-1 text-xl font-semibold uppercase tracking-wide rounded-full text-brand bg-brand/15">
              Referrals
            </span>
            <h2 className="text-3xl md:text-4xl font-semibold leading-tight text-gray-900">
              Invite Others to SafetyNet
            </h2>
            <p className="mt-5 text-gray-600 text-base leading-relaxed max-w-2xl mx-auto">
              Invite trusted individuals using your unique referral link.
              SafetyNet does not offer monetary rewards. Referral data is used
              solely for platform insights and recognition.
            </p>
          </div>

          <div className="mt-16 grid grid-cols-1 sm:grid-cols-3 gap-8">
            <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 hover:translate-y-2 transition-all">
              <h3 className="font-semibold text-lg text-gray-900">Unique Referral Links</h3>
              <p className="mt-2 text-sm text-gray-600">Each user receives a personal referral link to invite others securely.</p>
            </div>
            <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 hover:translate-y-2 transition-all">
              <h3 className="font-semibold text-lg text-gray-900">No Monetary Incentives</h3>
              <p className="mt-2 text-sm text-gray-600">SafetyNet prioritizes disciplined growth over reward-based referrals.</p>
            </div>
            <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 hover:translate-y-2 transition-all">
              <h3 className="font-semibold text-lg text-gray-900">Recognition & Insights</h3>
              <p className="mt-2 text-sm text-gray-600">Referral data helps improve the platform and recognize contributors.</p>
            </div>
          </div>

        </div>
      </section>

      <FAQSection />
      <Fotter />
    </main>
  );
}
