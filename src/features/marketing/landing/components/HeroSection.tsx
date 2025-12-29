import { ArrowRight, Moon, Sun } from "lucide-react";
import { useState } from "react";
import { heroImage, heroImageDark, logoImage } from "../domain";

interface HeroSectionProps {
  onLogin: () => void;
  onSignup: () => void;
}

export function HeroSection({ onLogin, onSignup }: HeroSectionProps) {
  const [isDarkDemo, setIsDarkDemo] = useState(false);

  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-indigo-50 via-purple-50 to-pink-50 px-6">
      {/* Dark Mode Toggle - Bottom right of hero section (desktop only) */}
      <button
        onClick={() => setIsDarkDemo(!isDarkDemo)}
        className="absolute right-8 bottom-32 z-50 hidden items-center gap-2 rounded-full border-2 border-purple-200 bg-white/90 px-4 py-3 shadow-lg backdrop-blur-sm transition-all hover:scale-105 hover:shadow-xl lg:flex"
        aria-label="Toggle dark mode demo"
      >
        {isDarkDemo ? (
          <Sun className="h-5 w-5 text-yellow-500" />
        ) : (
          <Moon className="h-5 w-5 text-purple-600" />
        )}
        <span className="text-sm text-gray-700">
          {isDarkDemo ? "ライト" : "ダーク"}
        </span>
      </button>

      {/* Curved bottom */}
      <div
        className="absolute right-0 bottom-0 left-0 h-32 bg-white"
        style={{
          clipPath: "ellipse(75% 100% at 50% 100%)",
        }}
      ></div>

      {/* Hero Image - Background (behind content) */}
      <div className="pointer-events-none absolute top-0 right-0 bottom-0 z-0 hidden w-[60%] lg:block">
        <div className="relative flex h-full items-start justify-end pt-40 pr-8">
          <div className="relative w-full max-w-3xl">
            <div
              className={`absolute -inset-8 rounded-[4rem] blur-3xl transition-colors duration-500 ${isDarkDemo ? "bg-purple-400/30" : "bg-purple-200/30"}`}
            ></div>
            <div
              className={`relative overflow-hidden rounded-3xl border-4 opacity-85 shadow-2xl backdrop-blur-sm transition-colors duration-500 ${isDarkDemo ? "border-purple-400/40" : "border-purple-200/40"}`}
            >
              <img
                src={isDarkDemo ? heroImageDark : heroImage}
                alt="Novel App Interface"
                className="h-auto w-full transition-opacity duration-500"
              />
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-8xl relative z-10 container mx-auto px-4 pt-8 pb-32 md:px-8 md:pb-56">
        <nav className="mb-20 flex items-center justify-between md:mb-40">
          <div className="flex items-center gap-3">
            <img
              src={logoImage}
              alt="Novel Logo"
              className="h-10 w-auto object-contain md:h-16"
            />
          </div>
          <button
            onClick={onLogin}
            className="rounded-full border-2 border-purple-200 bg-white/80 px-4 py-2 text-sm tracking-wide text-purple-600 shadow-sm backdrop-blur-sm transition-all hover:bg-white hover:shadow-md md:px-8 md:py-4 md:text-xl"
          >
            ログイン
          </button>
        </nav>

        <div className="relative z-10">
          <div>
            {/* Left: Text Content */}
            <div>
              <h1 className="mb-1 max-w-5xl text-4xl leading-[1.2] tracking-tight text-gray-900">
                未知への恐怖を、
              </h1>
              <h1 className="mb-6 max-w-5xl text-5xl leading-[1.2] tracking-tight text-gray-900">
                既知の安心に。
              </h1>
              <p className="textxl mb-12 max-w-3xl leading-relaxed tracking-wide text-gray-700">
                学生やフリーランスのための
                <br className="md:hidden" />
                新時代の
                <br className="hidden md:inline" />
                タスク管理アプリ
              </p>
              <button
                onClick={onSignup}
                className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-purple-600 to-pink-600 px-8 py-3 text-base tracking-wide text-white shadow-lg transition-all hover:scale-105 hover:shadow-2xl md:gap-3 md:px-16 md:py-6 md:text-xl"
              >
                今すぐはじめる
                <ArrowRight className="h-5 w-5 md:h-6 md:w-6" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
