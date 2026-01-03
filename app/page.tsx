import Navbar from "./components/Navbar";
import Reveal from "./components/Reveal";
import BackgroundBlobs from "./components/BackgroundBlobs";

export default function Home() {
  return (
    <main className="relative min-h-screen bg-white overflow-hidden">
      {/* Background blobs (covers whole page) */}
      <BackgroundBlobs/>

      {/* Navbar */}
      <Navbar />

      {/* HERO SECTION */}
      <section className="relative z-10 px-4 pt-20 md:pt-28 pb-14 md:pb-20 max-w-6xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <Reveal>
              <h1 className="text-4xl md:text-5xl font-semibold text-gray-900 leading-tight">
                Save with discipline.
                <br />
                Retire with confidence.
              </h1>
            </Reveal>

            <Reveal>
              <p className="mt-6 text-lg text-gray-600 max-w-xl">
                Savora is a subscription-based savings and retirement platform
                built for working professionals who want structure, control, and
                long-term financial clarity.
              </p>
            </Reveal>
          </div>

          {/* Empty right column for balance (future illustration) */}
          {/* Right-side advantages (md & lg only) */}
<div className="hidden md:flex justify-center">
  <Reveal>
    <div className="w-full max-w-sm rounded-xl border border-gray-200 bg-white/80 backdrop-blur-sm p-6">
      <h3 className="text-sm font-semibold text-gray-900">
        Why professionals choose Savora
      </h3>

      <ul className="mt-4 space-y-3 text-gray-700">
        <li className="flex items-start gap-3">
          <span className="mt-1 text-green-600">✓</span>
          <span>Designed for people with consistent income</span>
        </li>

        <li className="flex items-start gap-3">
          <span className="mt-1 text-green-600">✓</span>
          <span>Disciplined saving with controlled withdrawals</span>
        </li>

        <li className="flex items-start gap-3">
          <span className="mt-1 text-green-600">✓</span>
          <span>Retirement funds locked for long-term security</span>
        </li>

        <li className="flex items-start gap-3">
          <span className="mt-1 text-green-600">✓</span>
          <span>Flat $15/month — no hidden charges</span>
        </li>

        <li className="flex items-start gap-3">
          <span className="mt-1 text-green-600">✓</span>
          <span>Clear rules and full transparency</span>
        </li>
      </ul>
    </div>
  </Reveal>
</div>

          
        </div>
      </section>

      {/* WHY SAVORA */}
      <section className="relative z-10 px-4 py-14 md:py-20 max-w-5xl mx-auto">
        <Reveal>
          <h2 className="text-2xl font-semibold text-gray-900">
            Why Savora?
          </h2>
        </Reveal>

        <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
          {[
            "Designed for people with consistent income",
            "Encourages disciplined saving habits",
            "Prevents impulsive withdrawals",
            "Transparent rules with no hidden terms",
          ].map((text, i) => (
            <Reveal key={i}>
              <div className="rounded-lg border border-gray-200 p-5 text-gray-700 bg-white/70 backdrop-blur-sm">
                {text}
              </div>
            </Reveal>
          ))}
        </div>
      </section>
      {/* HOW IT WORKS */}
      <BackgroundBlobs/>
      <section className="relative z-10 px-4 py-14 md:py-20 max-w-5xl mx-auto">
        <Reveal>
          <h2 className="text-2xl font-semibold text-gray-900">
            How Savora Works
          </h2>
        </Reveal>
        <div className="mt-10 space-y-5">
          {[
            "Create an account and confirm your income source",
            "Subscribe for $15/month to unlock all features",
            "Set savings goals and add money manually",
            "Withdraw only during fixed monthly windows",
          ].map((step, i) => (
            <Reveal key={i}>
              <div className="flex gap-4">
                <span className="font-medium text-gray-400">
                  0{i + 1}
                </span>
                <p className="text-gray-700">{step}</p>
              </div>
            </Reveal>
          ))}
        </div>
         <BackgroundBlobs/>
      </section>
  
      {/* MID CTA */}
      <section className="relative z-10 px-4 py-14 md:py-20 max-w-5xl mx-auto text-center">
        <Reveal>
          <h2 className="text-2xl md:text-3xl font-semibold text-gray-900">
            Ready to build disciplined savings?
          </h2>
        </Reveal>

        <Reveal>
          <p className="mt-4 text-gray-600 max-w-2xl mx-auto">
            Create an account to explore Savora. Subscription is required only
            after onboarding.
          </p>
        </Reveal>

        <Reveal>
          <div className="mt-8 flex flex-col sm:flex-row justify-center gap-4">
            <a
              href="/login"
              className="px-6 py-3 rounded-md border border-gray-300 text-gray-800 font-medium hover:bg-gray-100 transition"
            >
              Login
            </a>

            <a
              href="/signup"
              className="px-6 py-3 rounded-md bg-gray-900 text-white font-medium hover:bg-gray-800 transition"
            >
              Sign Up
            </a>
          </div>
        </Reveal>
      </section>

      {/* SUBSCRIPTION POLICY */}
      <section className="relative z-10 px-4 py-14 md:py-20 max-w-5xl mx-auto">
        <Reveal>
          <h2 className="text-2xl font-semibold text-gray-900">
            Simple subscription. No hidden charges.
          </h2>
        </Reveal>

        <Reveal>
          <p className="mt-6 text-gray-700 max-w-2xl">
            Savora operates on a flat <strong>$15/month</strong> subscription.
            This gives you full access to savings goals, retirement planning,
            withdrawals, analytics, and support.
          </p>
        </Reveal>

        <Reveal>
          <p className="mt-4 text-gray-600 max-w-2xl">
            Savora does not earn from your savings. The subscription is our only
            revenue model.
          </p>
        </Reveal>
      </section>

      {/* FOOTER */}
      <footer className="relative z-10 px-4 py-10 border-t border-gray-200">
        <div className="max-w-5xl mx-auto text-sm text-gray-500 space-y-4">
          <p>
            Savora is a savings discipline platform. It does not provide banking,
            investment, or financial advisory services.
          </p>

          <div className="flex flex-wrap gap-4">
            <span>Privacy Policy</span>
            <span>Terms of Service</span>
            <span>Security</span>
            <span>FAQ</span>
          </div>

          <p className="text-xs text-gray-400">
            © {new Date().getFullYear()} Savora. All rights reserved.
          </p>
        </div>
      </footer>
    </main>
  );
}
