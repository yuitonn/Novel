import { ArrowRight } from "lucide-react";

interface CTASectionProps {
  onSignup: () => void;
}

export function CTASection({ onSignup }: CTASectionProps) {
  return (
    <section className="relative overflow-hidden bg-gradient-to-r from-purple-600 to-pink-600 py-48">
      {/* Top gradient overlay for smooth transition */}
      <div className="pointer-events-none absolute left-0 right-0 top-0 h-32 bg-gradient-to-b from-purple-200/80 to-transparent md:h-48"></div>

      <div className="container relative z-10 mx-auto px-8 text-center">
        <h2 className="mb-6 text-3xl leading-[1.15] tracking-tight text-white md:mb-10 md:text-7xl">
          未知への恐怖を、
          <br />
          既知の安心に
        </h2>
        <p className="mx-auto mb-12 max-w-2xl px-4 text-base leading-relaxed tracking-wide text-purple-100 md:mb-20 md:text-2xl">
          学生やフリーランスのための、新時代のタスク管理アプリ
        </p>
        <button
          onClick={onSignup}
          className="inline-flex items-center gap-2 rounded-full bg-white px-8 py-4 text-base tracking-wide text-gray-900 transition-all hover:scale-105 hover:shadow-2xl md:gap-4 md:px-20 md:py-7 md:text-2xl"
        >
          今すぐはじめる
          <ArrowRight className="h-5 w-5 md:h-6 md:w-6" />
        </button>
      </div>
    </section>
  );
}
