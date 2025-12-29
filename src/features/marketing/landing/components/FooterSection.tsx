import { logoImage } from "../domain";

interface FooterSectionProps {
  onTerms: () => void;
  onPrivacy: () => void;
}

export function FooterSection({ onTerms, onPrivacy }: FooterSectionProps) {
  return (
    <footer className="relative overflow-hidden bg-gradient-to-r from-purple-600 to-pink-600 pt-0 pb-12 md:pb-16">
      {/* Decorative elements */}
      <div className="absolute inset-0 opacity-20">
        <div className="absolute top-0 left-1/4 h-64 w-64 rounded-full bg-white blur-3xl"></div>
        <div className="absolute right-1/4 bottom-0 h-64 w-64 rounded-full bg-white blur-3xl"></div>
      </div>

      <div className="relative z-10 container mx-auto px-6 md:px-12">
        <div className="mx-auto max-w-6xl">
          {/* Main Footer Content */}
          <div className="mb-8 rounded-3xl border-2 border-white/20 bg-white/10 p-8 shadow-lg backdrop-blur-sm md:rounded-[2.5rem] md:p-12">
            <div className="grid grid-cols-1 gap-8 md:grid-cols-3 md:gap-12">
              {/* Logo & Tagline */}
              <div className="md:col-span-2">
                <img
                  src={logoImage}
                  alt="Novel Logo"
                  className="mb-4 h-10 w-auto object-contain md:h-12"
                />
                <p className="mb-3 text-lg leading-relaxed text-white md:text-xl">
                  未知への恐怖を、既知の安心に。
                </p>
                <p className="max-w-md text-sm leading-relaxed text-purple-100 md:text-base">
                  学生やフリーランスのための、新時代のタスク管理アプリ
                </p>
              </div>

              {/* Legal Links */}
              <div>
                <h4 className="mb-2 text-base text-white md:text-lg">Legal</h4>
                <div className="flex flex-col gap-2 text-sm md:text-base">
                  <button
                    onClick={(e) => {
                      e.preventDefault();
                      onTerms();
                    }}
                    className="flex items-center gap-2 text-left text-purple-100 transition-colors duration-200 hover:text-white"
                  >
                    <span className="text-white">→</span>
                    利用規約
                  </button>
                  <button
                    onClick={(e) => {
                      e.preventDefault();
                      onPrivacy();
                    }}
                    className="flex items-center gap-2 text-left text-purple-100 transition-colors duration-200 hover:text-white"
                  >
                    <span className="text-white">→</span>
                    プライバシーポリシー
                  </button>
                </div>

                <h4 className="mt-6 mb-2 text-base text-white md:text-lg">
                  公開ライブラリ
                </h4>
                <div className="flex flex-col gap-3 text-sm md:text-base">
                  <a
                    href="https://github.com/yuitonn/react-matrix-canvas"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 text-purple-100 transition-colors duration-200 hover:text-white"
                  >
                    <span className="text-white">→</span>
                    react-matrix-canvas
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Copyright */}
          <div className="text-center">
            <p className="text-sm text-purple-100">
              © 2025 Novel. All rights reserved.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
