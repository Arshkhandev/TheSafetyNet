"use client";

import Reveal from "./Reveal";

export default function Subscription() {
  return (
    <Reveal>
      <section className="relative z-10 py-8 px-4">
        <div className="max-w-6xl mx-auto">

          <h2 className="text-2xl md:text-3xl font-semibold text-center text-gray-900">
            SIMPLE PRICING, FOR EVERYONE
          </h2>
          <p className="mt-4 text-center text-gray-600 max-w-2xl mx-auto">
            Start free. Upgrade only when you're ready.
          </p>

          <div className="mt-16 grid grid-cols-1 md:grid-cols-2 gap-2 max-w-xl mx-4 md:mx-auto">

            {/* FREE PLAN */}
            <div className="rounded-2xl border border-gray-200 p-8 text-center bg-white">
              <h3 className="text-lg font-semibold text-gray-800">Free</h3>
              <p className="mt-4 text-4xl font-bold text-gray-900">$0</p>
              <p className="mt-2 text-gray-500">Perfect to get started</p>

              <button className="mt-6 w-full rounded-full text-brand border border-gray-300 py-3 text-sm font-medium hover:bg-gray-100 transition">
                Get started
              </button>

              <ul className="mt-8 space-y-3 text-sm text-gray-600 text-left">
                <li>✓ Basic dashboard access</li>
                <li>✓ Limited features</li>
                <li>✓ Email support</li>
              </ul>
            </div>

            {/* PRO PLAN */}
            <div className="rounded-2xl p-8 text-center bg-brand hover:translate-y-2 text-white shadow-xl md:scale-105 transition">
              <h3 className="text-lg font-semibold">Pro</h3>
              <p className="mt-4 text-4xl font-bold">$15</p>
              <p className="mt-2 text-white/70">All features unlocked</p>

              <button className="mt-6 w-full rounded-full bg-white text-brand py-3 text-sm font-semibold hover:bg-brand/10 cursor-pointer transition">
                Upgrade now
              </button>

              <ul className="mt-8 space-y-3 text-sm text-white/80 text-left">
                <li>✓ Unlimited access</li>
                <li>✓ All premium features</li>
                <li>✓ Priority support</li>
                <li>✓ Advanced analytics</li>
              </ul>
            </div>

          </div>
        </div>
      </section>
    </Reveal>
  );
}