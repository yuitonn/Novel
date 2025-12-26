export function ProblemsSection() {
  return (
    <section className="bg-white py-20 md:py-40">
      <div className="container mx-auto max-w-5xl px-4 md:px-8">
        <div className="mb-12 text-center md:mb-20">
          <h2 className="mb-8 text-3xl leading-[1.15] tracking-tight text-gray-900 md:mb-16 md:text-6xl">
            こんな悩み、
            <br />
            ありませんか？
          </h2>
        </div>

        <div className="mx-auto max-w-3xl rounded-3xl bg-gradient-to-br from-purple-50 to-pink-50 p-6 text-center md:p-14">
          <p className="mb-6 text-sm uppercase tracking-wide text-purple-500 md:mb-8 md:text-base">
            よくあるモヤモヤ
          </p>
          <div className="grid grid-cols-1 gap-4 text-base text-gray-800 md:grid-cols-2 md:gap-6 md:text-xl">
            <div className="rounded-2xl bg-white/60 p-4 backdrop-blur-sm md:p-6">
              何すればいいかわからない
            </div>
            <div className="rounded-2xl bg-white/60 p-4 backdrop-blur-sm md:p-6">
              やる気にならない...
            </div>
            <div className="rounded-2xl bg-white/60 p-4 backdrop-blur-sm md:p-6">
              他のことで気が逸れる
            </div>
            <div className="rounded-2xl bg-white/60 p-4 backdrop-blur-sm md:p-6">
              何やったっけ
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
