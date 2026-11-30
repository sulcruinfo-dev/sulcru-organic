
export default function Hero({ navigateTo }) {
  return (
    <section className="relative min-h-[92vh] overflow-hidden border-b border-yellow-500/10 bg-black">

      {/* Responsive Sulcru Organic backgrounds */}
      <div
        className="
          absolute inset-0
          bg-[url('/sulcru-hero-mobile.png')]
          bg-cover bg-center
          md:bg-[url('/sulcru-hero.png')]
          md:bg-center
        "
      />

      {/* Responsive dark overlay */}
      <div className="
        absolute inset-0
        bg-gradient-to-b from-black/70 via-black/40 to-black/75
        md:bg-gradient-to-r md:from-black/80 md:via-black/45 md:to-black/10
      " />

      {/* Hero content */}
      <div className="relative z-10 flex min-h-[75vh] items-center px-6 py-20 lg:px-20 lg:py-24">

        <div className='max-w-2xl lg:-translate-y-16'>

          <p className="mb-6 text-sm font-semibold uppercase tracking-[0.25em] text-yellow-400">
            Pure By Nature. Powered By Science.
          </p>

          <h1 className="mb-8 text-center text-5xl font-black leading-tight text-white sm:text-6xl md:text-7xl md:leading-[0.95] lg:text-left">
            Premium Organic
            <br />
            Agricultural Solutions
            <br />
            <span className="text-yellow-400">
              for Better Growth
            </span>
          </h1>

          <p className="mb-8 max-w-xl text-center text-lg leading-relaxed text-zinc-200 md:mb-10 md:text-xl lg:text-left">
            High-performance organic agricultural products developed to
            improve soil health, strengthen plant development, increase crop
            productivity, and support sustainable farming systems.
          </p>

          <div className="flex flex-col items-center gap-4 sm:flex-row sm:gap-5 lg:items-start">

            <button
              onClick={() => navigateTo('benefits')}
              className="hidden rounded-2xl border border-yellow-500 px-10 py-4 font-bold text-yellow-400 transition hover:bg-yellow-400 hover:text-black md:inline-block"
            >
              LEARN MORE
            </button>

          </div>
        </div>
      </div>

      {/* Benefit cards */}
      <div className="relative z-10 px-6 pb-14 lg:px-20">

        <div className="grid gap-6 rounded-3xl border border-yellow-500/20 bg-zinc-950/90 p-8 backdrop-blur md:grid-cols-4">

          <div className="flex items-start gap-4">
            <div className="flex h-14 w-14 items-center justify-center rounded-full border border-yellow-500 text-2xl text-yellow-400">
              🌿
            </div>
            <div>
              <h3 className="mb-1 text-lg font-bold text-white">100% Organic</h3>
              <p className="text-sm text-zinc-400">
                Pure, natural & chemical-free agricultural support.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-4">
            <div className="flex h-14 w-14 items-center justify-center rounded-full border border-yellow-500 text-2xl text-yellow-400">
              🧪
            </div>
            <div>
              <h3 className="mb-1 text-lg font-bold text-white">Science Backed</h3>
              <p className="text-sm text-zinc-400">
                Formulated for real agricultural field performance.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-4">
            <div className="flex h-14 w-14 items-center justify-center rounded-full border border-yellow-500 text-2xl text-yellow-400">
              🛡️
            </div>
            <div>
              <h3 className="mb-1 text-lg font-bold text-white">Field Tested</h3>
              <p className="text-sm text-zinc-400">
                Designed for commercial farms, nurseries, and growers.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-4">
            <div className="flex h-14 w-14 items-center justify-center rounded-full border border-yellow-500 text-2xl text-yellow-400">
              ♻️
            </div>
            <div>
              <h3 className="mb-1 text-lg font-bold text-white">Sustainable</h3>
              <p className="text-sm text-zinc-400">
                Supports regenerative and environmentally responsible farming.
              </p>
            </div>
          </div>

        </div>
      </div>

    </section>
  );
}
