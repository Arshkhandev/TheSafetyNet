import Navbar from "./components/Navbar";
import Reveal from "./components/Reveal";
import BackgroundBlobs from "./components/BackgroundBlobs";
import DashboardPreview from "./components/Dashboard";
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
   <DashboardPreview/>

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


<FAQSection/>

      {/* FOOTER */}
     <Fotter/>
    </main>
  );
}
