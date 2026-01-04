"use client";

import Link from "next/link";
import { useState } from "react";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <nav className="w-full border-b border-purple-100 bg-white/80 backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-4">
        {/* Main row */}
        <div className="flex h-16 items-center justify-between">
          
          {/* Logo */}
          <Link
            href="/"
            className="text-xl font-semibold bg-linear-to-r from-purple-600 to-pink-500 bg-clip-text text-transparent"
          >
            theSafetyNet
          </Link>

          {/* Desktop buttons */}
          <div className="hidden md:flex items-center gap-3">
            <Link
              href="/login"
              className="text-sm  px-4 py-2 rounded-md  text-white bg-violet-500 hover:bg-violet-600"
            >
              Login
            </Link>

            <Link
              href="/signup"
              className="text-sm font-medium px-4 py-2 rounded-md text-white
                         bg-violet-500 hover:bg-violet-600"
            >
              Sign Up
            </Link>
          </div>

          {/* Mobile menu icon */}
          <button
            onClick={() => setOpen(!open)}
            className="md:hidden text-2xl text-gray-700"
            aria-label="Toggle menu"
          >
            ☰
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="md:hidden border-t border-purple-100 bg-white px-4 py-4">
          <div className="flex flex-col gap-3">
            <Link
              href="/login"
              className="text-sm font-medium text-center px-4 py-2
                         rounded-md bg-violet-600 text-white"
              onClick={() => setOpen(false)}
            >
              Login
            </Link>

            <Link
              href="/signup"
              className="text-sm font-medium text-center px-4 py-2 rounded-md text-white
                         bg-violet-600"
              onClick={() => setOpen(false)}
            >
              Sign Up
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
}
