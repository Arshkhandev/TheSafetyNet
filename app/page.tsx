import Navbar from "./components/Navbar";
import Reveal from "./components/Reveal";
import BackgroundBlobs from "./components/BackgroundBlobs";
import Fotter from "./components/Fotter";
import { FaQ } from "react-icons/fa6";
import FAQSection from "./components/Faq";
import Subscription from "./components/Subsription";
import LovedByDisciplinedSavers from "./components/LovedByDisciplinedSavers";
import {
  FileText,
  Repeat,
  CreditCard,
  Landmark,
  TrendingUp,
} from "lucide-react";
import FeaturedSafetynet from "./components/LovedByDisciplinedSavers";


export default function Home() {
  return (
   <main className="relative min-h-screen bg-white overflow-hidden">
      {/* Background blobs (covers whole page) */}
      <BackgroundBlobs/>

      {/* Navbar */}
      <Navbar />

      {/* HERO SECTION */}
     {/* HERO */}
<section className="relative z-10 px-4 pt-12  md:pt-36 pb-24">
  <div className="max-w-6xl mx-auto text-center">

    {/* Headline */}
    <Reveal>
      <h1 className="text-4xl md:text-5xl xl:text-6xl font-semibold text-gray-900 leading-tight">
        SAVE WITH DISCIPLINE
        <br />
        AND RETIRE WITH CONFIDENCE
      </h1>
    </Reveal>

    {/* Subtitle */}
    <Reveal>
      <p className="mt-6 text-base md:text-lg text-gray-600 max-w-2xl mx-auto">
        theSafetyNet is a subscription-based savings and retirement platform
        built for working professionals who want structure, control,
        and long-term financial clarity.
      </p>
    </Reveal>

    {/* CTA Buttons */}
    <Reveal>
      <div className="mt-8 flex justify-center gap-4">
        <a
          href="/signup"
          className="px-6 py-3 rounded-md text-sm font-medium text-white
                     bg-violet-600
                    "
        >
          Get started
        </a>

        <a
          href="/about"
          className="px-6 py-3 rounded-md text-sm font-medium
                     border border-gray-300 text-gray-700
                     hover:bg-gray-100 transition"
        >
          Learn more
        </a>
      </div>
    </Reveal>

    {/* DASHBOARD MOCK */}
    <Reveal>  {/* STATIC FAKE DASHBOARD PREVIEW */}
<div className="mt-16 rounded-2xl border border-gray-200 bg-white/80 shadow-xl p-4 sm:p-8 text-left w-full max-w-4xl mx-auto">

  {/* Header */}
  <div className="mb-6 flex items-start justify-between gap-4">
    <div>
      <h2 className="text-lg sm:text-2xl font-semibold text-gray-900">Welcome, Alex Johnson 👋</h2>
      <p className="text-gray-400 text-xs sm:text-sm mt-1">alex@example.com</p>
    </div>
    <div className="rounded-lg bg-violet-600 px-3 py-2 text-xs sm:text-sm font-medium text-white cursor-default whitespace-nowrap">
      Log out
    </div>
  </div>

  {/* Stats */}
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

  {/* Recent Activity */}
  <div className="rounded-xl border border-gray-100 bg-gray-50 p-4 sm:p-5">
    <p className="text-sm font-semibold text-gray-800 mb-4">Recent Activity</p>
    {[
      ["Salary credited", "+ $2,000"],
      ["Savings deposit", "- $400"],
      ["Emergency withdrawal", "- $150"],
    ].map(([label, amount]) => (
      <div key={label} className="flex justify-between items-center text-xs sm:text-sm py-2 border-b border-gray-100 last:border-0">
        <span className="text-gray-600">{label}</span>
        <span style={{ color: "#7c3aed", fontWeight: 500 }}>{amount}</span>
      </div>
    ))}
  </div>
</div></Reveal>

  </div>
</section>

<Subscription/>

{/* SAFETYNET TRUST BAR */}
{/* SAFETYNET TRUST BAR */}
{/* WHY CHOOSE THE SAFETYNET */}
{/* WHY SAFETYNET – STATEMENT GRID */}
<FeaturedSafetynet/>

{/* HOW SAFETYNET WORKS – STATEMENT GRID */}
<section className="relative z-10 px-4 mb-20 bg-violet-50/30 overflow-hidden">
  <div className="max-w-6xl mx-auto">

    {/* Heading */}
    <Reveal>
      <h2 className="text-xl sm:text-2xl md:text-3xl
                     font-semibold text-center
                     text-gray-900 uppercase tracking-wide">
        How Safetynet <span className="text-violet-600">Works..</span>
      </h2>
    </Reveal>

    <Reveal>
      <p className="mt-4 text-center text-gray-600 max-w-3xl mx-auto text-sm sm:text-base">
        Safetynet is a structured savings and retirement system built
        exclusively for individuals with consistent income. It prioritizes
        discipline, transparency, and long-term financial stability.
      </p>
    </Reveal>

    {/* Cards Grid (FIXED) */}
    <div className="mt-20 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 items-stretch">

      {/* Card 1 */}
      <Reveal>
        <div className="bg-white rounded-xl p-6 border border-violet-100
                        h-full flex flex-col justify-between
                        transition-transform duration-300 hover:-translate-y-2">
          <p className="text-sm text-gray-700 leading-relaxed">
            Safetynet is designed for individuals with active jobs or
            verifiable income sources. During onboarding, users must
            confirm employment or income details.
          </p>

          <div className="mt-6 flex items-center justify-between">
            <div>
              <p className="text-sm font-semibold text-gray-900 uppercase">
                Eligibility & target users
              </p>
              <p className="text-xs text-gray-500 uppercase">
                Verified onboarding
              </p>
            </div>

            <div className="h-9 w-9 rounded-full bg-violet-100 text-violet-600
                            flex items-center justify-center">
              <FileText size={18} />
            </div>
          </div>
        </div>
      </Reveal>

      {/* Card 2 */}
      <Reveal>
        <div className="bg-white rounded-xl p-6 border border-violet-100
                        h-full flex flex-col justify-between
                        transition-transform duration-300 hover:-translate-y-2">
          <p className="text-sm text-gray-700 leading-relaxed">
            Users can create multiple savings goals with defined targets.
            Withdrawals are permitted only during fixed monthly windows.
          </p>

          <div className="mt-6 flex items-center justify-between">
            <div>
              <p className="text-sm font-semibold text-gray-900 uppercase">
                Disciplined savings
              </p>
              <p className="text-xs text-gray-500 uppercase">
                Controlled withdrawals
              </p>
            </div>

            <div className="h-9 w-9 rounded-full bg-violet-100 text-violet-600
                            flex items-center justify-center">
              <Repeat size={18} />
            </div>
          </div>
        </div>
      </Reveal>

      {/* Card 3 */}
      <Reveal>
        <div className="bg-white rounded-xl p-6 border border-violet-100
                        h-full flex flex-col justify-between
                        transition-transform duration-300 hover:-translate-y-2">
          <p className="text-sm text-gray-700 leading-relaxed">
            Access to Safetynet requires a simple flat
            <strong> $15 monthly subscription</strong>, unlocking all features.
          </p>

          <div className="mt-6 flex items-center justify-between">
            <div>
              <p className="text-sm font-semibold text-gray-900 uppercase">
                Subscription access
              </p>
              <p className="text-xs text-gray-500 uppercase">
                One plan, full access
              </p>
            </div>

            <div className="h-9 w-9 rounded-full bg-violet-100 text-violet-600
                            flex items-center justify-center">
              <CreditCard size={18} />
            </div>
          </div>
        </div>
      </Reveal>

      {/* Card 4 */}
      <Reveal>
        <div className="bg-white rounded-xl p-6 border border-violet-100
                        h-full flex flex-col justify-between
                        transition-transform duration-300 hover:-translate-y-2">
          <p className="text-sm text-gray-700 leading-relaxed">
            Retirement savings remain locked until maturity,
            ensuring true long-term financial security.
          </p>

          <div className="mt-6 flex items-center justify-between">
            <div>
              <p className="text-sm font-semibold text-gray-900 uppercase">
                Retirement planning
              </p>
              <p className="text-xs text-gray-500 uppercase">
                Long-term lock-in
              </p>
            </div>

            <div className="h-9 w-9 rounded-full bg-violet-100 text-violet-600
                            flex items-center justify-center">
              <Landmark size={18} />
            </div>
          </div>
        </div>
      </Reveal>

      {/* Card 5 */}
      <Reveal>
        <div className="bg-white rounded-xl p-6 border border-violet-100
                        h-full flex flex-col justify-between
                        transition-transform duration-300 hover:-translate-y-2">
          <p className="text-sm text-gray-700 leading-relaxed">
            Progress timelines, remaining years, and forecasts
            are shown clearly to keep users informed.
          </p>

          <div className="mt-6 flex items-center justify-between">
            <div>
              <p className="text-sm font-semibold text-gray-900 uppercase">
                Progress visibility
              </p>
              <p className="text-xs text-gray-500 uppercase">
                Clear forecasts
              </p>
            </div>

            <div className="h-9 w-9 rounded-full bg-violet-100 text-violet-600
                            flex items-center justify-center">
              <TrendingUp size={18} />
            </div>
          </div>
        </div>
      </Reveal>

    </div>
  </div>
</section>

<section className="relative z-10  px-6 mb-20">
  <div className="max-w-6xl mx-auto">

    {/* Content wrapper (adds contrast) */}
    <div className="max-w-4xl mx-auto text-center bg-white/70 backdrop-blur
      rounded-3xl px-8 py-14">

      {/* Label */}
<span className="
  inline-flex items-center
  mb-4 px-4 py-1
  text-xl font-semibold uppercase tracking-wide
  rounded-full
  text-violet-600
  bg-[rgba(245,155,235,0.2)]
">
  Referrals
</span>



      {/* Heading */}
      <h2 className="text-3xl md:text-4xl font-semibold leading-tight text-gray-900">
        Invite Others to SafetyNet
      </h2>

      {/* Paragraph */}
      <p className="mt-5 text-gray-600 text-base leading-relaxed max-w-2xl mx-auto">
        Invite trusted individuals using your unique referral link.
        SafetyNet does not offer monetary rewards. Referral data is used
        solely for platform insights and recognition.
      </p>
    </div>

    {/* Cards */}
    <div className="mt-16 grid grid-cols-1 sm:grid-cols-3 gap-8 ">

      <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100  hover:translate-y-2">
        <h3 className="font-semibold text-lg text-gray-900">
          Unique Referral Links
        </h3>
        <p className="mt-2 text-sm text-gray-600">
          Each user receives a personal referral link to invite others securely.
        </p>
      </div>

      <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100  hover:translate-y-2 transition-all">
        <h3 className="font-semibold text-lg text-gray-900">
          No Monetary Incentives
        </h3>
        <p className="mt-2 text-sm text-gray-600">
          SafetyNet prioritizes disciplined growth over reward-based referrals.
        </p>
      </div>

      <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100  hover:translate-y-2 transition-all">
        <h3 className="font-semibold text-lg text-gray-900">
          Recognition & Insights
        </h3>
        <p className="mt-2 text-sm text-gray-600">
          Referral data helps improve the platform and recognize contributors.
        </p>
      </div>

    </div>
  </div>
</section>


<FAQSection/>

      {/* FOOTER */}
     <Fotter/>
    </main>
  );
}
