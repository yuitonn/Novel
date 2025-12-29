export function CoreProblemSection() {
  return (
    <section className="relative overflow-hidden bg-gray-900 py-20 md:py-40">
      {/* Curved top and bottom */}
      <div
        className="absolute top-0 right-0 left-0 h-16 bg-white md:h-32"
        style={{
          clipPath: "ellipse(75% 100% at 50% 0%)",
        }}
      ></div>
      <div
        className="absolute right-0 bottom-0 left-0 h-16 bg-pink-50 md:h-32"
        style={{
          clipPath: "ellipse(75% 100% at 50% 100%)",
        }}
      ></div>

      <div className="container mx-auto px-4 py-12 md:px-8 md:py-24">
        <div className="mx-auto max-w-5xl text-center">
          <p className="mb-8 text-lg tracking-wide text-gray-400 md:mb-16 md:text-3xl">
            つまるところ、
          </p>
          <div className="mb-12 inline-block rounded-2xl bg-white/10 px-6 py-3 backdrop-blur-sm md:mb-24 md:rounded-3xl md:px-14 md:py-7">
            <p className="text-2xl tracking-tight text-white md:text-5xl">
              なんかやる気が出ない
            </p>
          </div>

          <div className="mb-12 md:mb-24">
            <h2
              className="mb-8 text-5xl leading-none tracking-tighter md:mb-16 md:text-8xl lg:text-9xl"
              style={{
                background:
                  "linear-gradient(135deg, #A855F7 0%, #EC4899 50%, #F97316 100%)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              未知への恐怖
            </h2>
          </div>

          <p className="mx-auto max-w-3xl px-4 text-lg leading-[1.6] tracking-wide text-gray-300 md:text-3xl">
            やることの全容が見えない。
            <br />
            だから後回しにしたくなる。
            <br />
            けど、それが気がかりで...
            <br />
            他のやることにも影響する。
          </p>
        </div>
      </div>
    </section>
  );
}
