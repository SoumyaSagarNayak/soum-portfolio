"use client";

import { useState } from "react";

const BLOG_URL = "https://soum-blog.vercel.app/";

export default function Hero() {
  const [isLoaded, setIsLoaded] = useState(false);

  return (
    <section
      id="hero"
      className="relative"
      style={{ padding: "var(--sp-3xl) var(--sp-xl)", paddingTop: "120px" }}
    >
      <div className="max-w-[1200px] mx-auto grid grid-cols-1 lg:grid-cols-2 gap-[var(--sp-4xl)] items-center">
        {/* Left — Text */}
        <div className="animate-fade-in-up">
          <p
            className="text-[var(--mute)] text-[14px] font-medium leading-[20px] mb-[var(--sp-lg)] tracking-wide uppercase"
            style={{
              fontFamily:
                "var(--font-dm-mono), ui-monospace, SFMono-Regular, monospace",
              fontSize: "13px",
              lineHeight: "18px",
            }}
          >
            Hello, I&apos;m
          </p>

          <h1
            className="text-[var(--ink)] mb-[var(--sp-xl)]"
            style={{
              fontSize: "clamp(40px, 6vw, 64px)",
              fontWeight: 400,
              lineHeight: 1.1,
              letterSpacing: "-1.6px",
            }}
          >
            Soumya Sagar
            <br />
            <span
              style={{
                fontFamily:
                  "var(--font-instrument-serif), Georgia, 'Times New Roman', serif",
                fontStyle: "italic",
                fontWeight: 300,
                letterSpacing: "-0.5px",
              }}
            >
              Nayak
            </span>
          </h1>

          <p
            className="text-[var(--body)] mb-[var(--sp-2xl)] max-w-md"
            style={{ fontSize: "18px", lineHeight: "28px" }}
          >
            Full-stack developer crafting clean, responsive, and delightful web
            experiences. Currently pursuing B.Tech CSE at OUTR Bhubaneswar.
          </p>

          <div className="flex flex-wrap gap-[var(--sp-sm)]">
            <a
              href="#projects"
              className="inline-flex items-center text-[var(--on-primary)] text-[14px] font-medium leading-[20px] no-underline hover:opacity-90 transition-opacity"
              style={{
                background: "var(--primary)",
                padding: "var(--sp-sm) var(--sp-lg)",
                borderRadius: "var(--r-sm)",
              }}
            >
              View Projects
              <svg
                className="ml-1.5 w-3.5 h-3.5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M17 8l4 4m0 0l-4 4m4-4H3"
                />
              </svg>
            </a>
            <a
              href="#contact"
              className="inline-flex items-center text-[var(--ink)] text-[14px] font-medium leading-[20px] no-underline border border-[var(--hairline)] hover:border-[var(--mute)] transition-colors"
              style={{
                padding: "var(--sp-sm) var(--sp-lg)",
                borderRadius: "var(--r-sm)",
              }}
            >
              Get in Touch
            </a>

          </div>
        </div>


        {/* Right — Blog Website Preview */}
        <div
          className="animate-fade-in-up"
          style={{ animationDelay: "0.3s", opacity: 0 }}
        >
          <div
            className="border border-[var(--hairline)]"
            style={{
              background: "var(--canvas-soft)",
              borderRadius: "var(--r-md)",
              overflow: "hidden",
            }}
          >
            {/* Browser Title Bar */}
            <div
              className="flex items-center justify-between gap-2 border-b border-[var(--hairline)]"
              style={{ padding: "var(--sp-sm) var(--sp-lg)" }}
            >
              <div className="flex items-center gap-2 min-w-0">
                <div className="flex gap-1.5 shrink-0">
                  <span className="w-2.5 h-2.5 rounded-full bg-[#5a504a]" />
                  <span className="w-2.5 h-2.5 rounded-full bg-[#5a504a]" />
                  <span className="w-2.5 h-2.5 rounded-full bg-[#5a504a]" />
                </div>
                <span
                  className="text-[var(--mute)] ml-2 truncate"
                  style={{
                    fontFamily:
                      "var(--font-dm-mono), ui-monospace, SFMono-Regular, monospace",
                    fontSize: "12px",
                    lineHeight: "16px",
                  }}
                >
                  soum-blog.vercel.app
                </span>
              </div>

              <a
                href={BLOG_URL}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Open blog in new tab"
                className="inline-flex items-center gap-1 text-[var(--mute)] hover:text-[var(--ink)] transition-colors shrink-0 no-underline"
                style={{
                  fontFamily:
                    "var(--font-dm-mono), ui-monospace, SFMono-Regular, monospace",
                  fontSize: "12px",
                  lineHeight: "16px",
                }}
              >
                <span>Open</span>
                <svg
                  className="w-3.5 h-3.5"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M14 5h5m0 0v5m0-5L10 14M5 10v9a1 1 0 001 1h9"
                  />
                </svg>
              </a>
            </div>

            {/* Preview Frame */}
            <div className="relative w-full" style={{ height: "360px" }}>
              {!isLoaded && (
                <div
                  className="absolute inset-0 flex items-center justify-center text-[var(--mute)]"
                  style={{
                    fontFamily:
                      "var(--font-dm-mono), ui-monospace, SFMono-Regular, monospace",
                    fontSize: "12px",
                  }}
                >
                  Loading blog preview...
                </div>
              )}
              <iframe
                src={BLOG_URL}
                title="Soum Blog Preview"
                className="w-full h-full border-0"
                loading="lazy"
                onLoad={() => setIsLoaded(true)}
              />
            </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 hidden lg:flex flex-col items-center gap-2">
        <span
          className="text-[var(--mute)]"
          style={{ fontSize: "12px", lineHeight: "16px" }}
        >
          scroll
        </span>
        <div className="w-[1px] h-8 bg-[var(--hairline)] relative overflow-hidden">
          <div
            className="w-full bg-[var(--mute)] absolute top-0"
            style={{
              height: "8px",
              animation: "scrollDown 2s ease-in-out infinite",
            }}
          />
        </div>
      </div>

      <style jsx>{`
        @keyframes scrollDown {
          0% { top: -8px; }
          100% { top: 100%; }
        }
      `}</style>
    </section>
  );
}
