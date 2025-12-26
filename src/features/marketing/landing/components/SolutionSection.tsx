import { logoImage } from "../constants";
import { principles } from "../hooks/useLanding";

export function SolutionSection() {
  return (
    <section className="bg-gray-50 pb-24 pt-32 md:pb-40 md:pt-56">
      <div className="container mx-auto px-4 md:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="mb-16 text-center md:mb-24">
            <a
              href="https://hbr.org/2022/07/how-to-overcome-your-fear-of-the-unknown"
              target="_blank"
            >
              <div className="mb-12 inline-flex flex-col items-center gap-2 rounded-full bg-gradient-to-r from-gray-900 to-gray-800 px-6 py-3 shadow-lg md:mb-20 md:flex-row md:gap-4 md:px-10 md:py-5">
                <span className="text-xs uppercase tracking-widest text-white opacity-60 md:text-sm">
                  Based on
                </span>
                <div className="hidden h-6 w-px bg-white/20 md:block"></div>
                <span className="text-sm tracking-wide text-white md:text-lg">
                  Harvard Business Review
                </span>
              </div>
            </a>
            <h3 className="mb-4 text-xl leading-[1.2] tracking-tight text-gray-900 md:mb-6 md:text-3xl">
              <span className="pr-1 text-2xl md:text-5xl">未知への恐怖</span>
              を克服する
            </h3>
            <h3 className="mb-3 text-xl leading-[1.2] tracking-tight text-gray-900 md:mb-6 md:text-3xl">
              4つの原則
            </h3>
            <a
              href="https://hbr.org/2022/07/how-to-overcome-your-fear-of-the-unknown"
              target="_blank"
            >
              <p className="text-sm tracking-wide text-gray-500 md:text-base">
                Fear of the Unknown: How to Overcome It
              </p>
            </a>
          </div>

          <div className="mb-12 grid grid-cols-1 gap-4 md:mb-20 md:grid-cols-2 md:gap-6">
            {principles.map((item) => (
              <div
                key={item.num}
                className="rounded-2xl border-2 border-gray-100 bg-white p-6 transition-all duration-300 hover:shadow-xl md:rounded-3xl md:p-12"
              >
                <div className="mb-4 flex items-center gap-3 md:mb-6 md:gap-4">
                  <div
                    className={`${item.color} rounded-full px-3 py-1 text-sm text-white md:px-4 md:py-2 md:text-base`}
                  >
                    {item.num}
                  </div>
                  <span className="text-xs uppercase tracking-wider text-gray-500 md:text-sm">
                    {item.en}
                  </span>
                </div>
                <p className="text-xl leading-tight tracking-tight text-gray-900 md:text-3xl">
                  {item.text}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-16 text-center md:mt-32">
            <p className="mb-12 text-2xl tracking-tight text-gray-900 md:mb-24 md:text-4xl">
              これを実現するアプリが
            </p>
            <div className="inline-block rounded-3xl bg-white px-12 py-10 shadow-2xl md:px-24 md:py-20">
              <img src={logoImage} alt="Novel" className="h-16 md:h-28" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
