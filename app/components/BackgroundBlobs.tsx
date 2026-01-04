"use client";

export default function BackgroundBlobs() {
  return (
    <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden">

      {/* TOP LEFT */}
      <div
        className="
          absolute top-[-15%] left-[-15%]
          h-120 w-120
          rounded-full
          bg-purple-300/20 md:bg-purple-300/40
          blur-[180px]
        "
      />

      {/* TOP RIGHT */}
      <div
        className="
          absolute top-[10%] right-[-15%]
          h-124 w-124
          rounded-full
          bg-pink-300/15 md:bg-pink-300/35
          blur-[200px]
        "
      />

      {/* MID */}
      <div
        className="
          absolute top-[50%] left-[20%]
          h-103 w-103
          rounded-full
          bg-purple-200/15 md:bg-purple-200/35
          blur-[220px]
        "
      />

      {/* BOTTOM */}
      <div
        className="
          absolute bottom-[-20%] right-[10%]
          h-105 w-105
          rounded-full
          bg-pink-200/15 md:bg-pink-200/35
          blur-[200px]
        "
      />
    </div>
  );
}
