"use client";

export default function BackgroundBlobs() {
  return (
    <div className="pointer-events-none absolute inset-0 z-0">
      
      {/* TOP LEFT */}
      <div
        className="
          absolute top-[5%] left-[5%]
          h-60 w-60
          rounded-full
          bg-blue-400/10
          blur-[120px]
          animate-blob
        "
      />

      {/* TOP RIGHT */}
      <div
        className="
          absolute top-[20%] right-[5%]
          h-80 w-80
          rounded-full
          bg-emerald-400/10
          blur-[140px]
          animate-blob animation-delay-2000
        "
      />

      {/* MID */}
      <div
        className="
          absolute top-[55%] left-[30%]
          h-75 w-75
          rounded-full
          bg-indigo-400/10
          blur-[140px]
          animate-blob animation-delay-4000
        "
      />

      {/* BOTTOM */}
      <div
        className="
          absolute bottom-[10%] right-[20%]
          h-70 w-70
          rounded-full
          bg-sky-400/10
          blur-[140px]
          animate-blob animation-delay-6000
        "
      />
    </div>
  );
}
