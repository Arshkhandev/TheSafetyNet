"use client";

import React from "react";

const Footer = () => {
  return (
    <footer className="relative z-10 bg-white border-t border-gray-200 px-6 py-12">
      <div className="max-w-6xl mx-auto">

        {/* Top Section */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10">

          {/* Brand */}
          <div className="space-y-4">
            <h2 className="text-lg font-semibold text-gray-900">
              theSafetyNet
            </h2>
            <p className="text-sm text-gray-600 leading-relaxed">
              A savings discipline platform. Not a bank, investment, or
              financial advisory service.
            </p>
          </div>

          {/* Resources */}
          <div>
            <h3 className="text-sm font-semibold text-gray-900 mb-3">
              Resources
            </h3>
            <ul className="space-y-2 text-sm text-gray-600">
              <li className="hover:text-gray-900 cursor-pointer">Pricing</li>
              <li className="hover:text-gray-900 cursor-pointer">FAQ</li>
              <li className="hover:text-gray-900 cursor-pointer">Blog</li>
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h3 className="text-sm font-semibold text-gray-900 mb-3">
              Legal
            </h3>
            <ul className="space-y-2 text-sm text-gray-600">
              <li className="hover:text-gray-900 cursor-pointer">Privacy Policy</li>
              <li className="hover:text-gray-900 cursor-pointer">Terms of Service</li>
              <li className="hover:text-gray-900 cursor-pointer">Security</li>
            </ul>
          </div>

          {/* Subscribe */}
          <div>
            <h3 className="text-sm font-semibold text-gray-900 mb-3">
              Stay up to date
            </h3>
            <div className="flex gap-2">
              <input
                type="email"
                placeholder="Enter your email"
                className="w-full rounded-md px-3 py-2 text-sm border border-gray-300 text-gray-900 focus:outline-none focus:ring-2 focus:ring-violet-500"
              />
              <button className="rounded-md bg-violet-600 text-white px-4 text-sm font-medium hover:bg-violet-700 transition">
                Subscribe
              </button>
            </div>
          </div>

        </div>

        {/* Divider */}
        <div className="my-8 h-px bg-gray-200" />

        {/* Bottom */}
        <div className="flex flex-col md:flex-row items-center justify-between text-xs text-gray-500 gap-4">
          <p>
            © {new Date().getFullYear()} theSafetyNet. All rights reserved.
          </p>

          <div className="flex gap-4">
            <span className="hover:text-gray-900 cursor-pointer">Twitter</span>
            <span className="hover:text-gray-900 cursor-pointer">GitHub</span>
            <span className="hover:text-gray-900 cursor-pointer">Discord</span>
          </div>
        </div>

      </div>
    </footer>
  );
};

export default Footer;
