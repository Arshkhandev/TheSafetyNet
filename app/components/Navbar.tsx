"use client";

import Link from "next/link";
import { useState } from "react";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <nav className="w-full border-b border-gray-200 bg-white">
      <div className="md:mx-auto max-w-7xl px-4">
        {/* Logo left we should give in future */}
        <div className="flex h-16 items-center justify-between">
          
       
          <Link href="/" className="text-xl font-semibold text-gray-900 ">
            Savora
          </Link>

        
          <div className="hidden md:flex items-center gap-4">
            <Link
              href={"/login"}
              className="text-sm font-medium rounded-md px-4 py-2 bg-gray-900 hover:text-white hover:bg-gray-700"
            >
              Login
            </Link>

            <Link
              href={"/signup"}
              className="rounded-md bg-gray-900 px-4 py-2 text-sm font-medium text-white hover:bg-gray-700"
            >
              Sign Up
            </Link>
          </div>

        
          <button
            onClick={() => setOpen(!open)}
            className="md:hidden text-gray-700 focus:outline-none"
            aria-label="Toggle menu"
          >
            ☰
          </button>
        </div>
      </div>

      {open && (
        <div className="md:hidden border-t border-gray-200 bg-white px-4 py-4">
          <div className="flex flex-col gap-3">
            <Link
              href="/login"
              className="text-sm font-medium text-center px-4 py-2 bg-blue-400 rounded-md"
              onClick={() => setOpen(false)}
            >
              Login
            </Link>

            <Link
              href="/signup"
              className="rounded-md bg-blue-400 px-4 py-2 text-sm font-medium text-white text-center"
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
