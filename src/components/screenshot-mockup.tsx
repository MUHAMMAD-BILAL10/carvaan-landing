"use client";

/* eslint-disable @next/next/no-img-element */

export function ScreenshotMockup({
  screenshotSrc,
  alt,
  className = "",
}: {
  screenshotSrc?: string;
  alt: string;
  className?: string;
}) {
  return (
    <div className={`relative ${className}`}>
      {/* Phone frame */}
      <div className="relative mx-auto w-full">
        {/* Outer bezel */}
        <div className="relative rounded-[1.75rem] sm:rounded-4xl md:rounded-[2.5rem] bg-linear-to-b from-zinc-800 to-zinc-900 p-1.5 sm:p-2 md:p-2.5 shadow-2xl shadow-accent/10">
          {/* Screen area */}
          <div className="w-full aspect-9/19.5 rounded-[1.25rem] sm:rounded-3xl md:rounded-4xl overflow-hidden bg-white">
            {screenshotSrc ? (
              <img
                src={screenshotSrc}
                alt={alt}
                className="w-full h-full object-cover object-top"
              />
            ) : (
              <div className="w-full h-full bg-linear-to-br from-blue-50 to-sky-50 flex items-center justify-center">
                <p className="text-xs font-medium text-zinc-400">{alt}</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
