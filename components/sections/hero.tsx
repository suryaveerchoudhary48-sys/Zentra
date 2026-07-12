import { ArrowRight, ArrowUpRight, ShieldCheck } from "lucide-react";
import FadeUp from "@/components/animations/fade-up";

export default function Hero() {
  return (
    <section className="overflow-hidden bg-white">

      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-16 px-8 py-16 lg:grid-cols-2">

        {/* LEFT */}

        <div>

          <FadeUp>
            <div className="mb-8 inline-flex items-center gap-3 rounded-full border border-zinc-200 bg-white px-4 py-2 shadow-sm">
              <span className="rounded-full bg-[#1F4AA8] px-3 py-1 text-xs font-semibold text-white">
                B2B / B2C
              </span>
              <span className="text-sm text-zinc-600">
                Global technology trading, done right.
              </span>
            </div>
          </FadeUp>

          <h1 className="max-w-xl text-6xl font-black leading-[1.05] tracking-tight text-[#1F4AA8] lg:text-7xl">

            Reliable Global Supplier of Technology & Consumer Products.

          </h1>

          <p className="mt-8 max-w-xl text-xl leading-9 text-zinc-600">

            Zentra supplies premium electronics, gadgets, accessories
            and toys to retailers, distributors and businesses across
            the globe.

          </p>

          <div className="mt-10 flex flex-wrap gap-5">

            <button className="flex items-center gap-3 rounded-full bg-[#1F4AA8] px-8 py-5 text-lg font-semibold text-white">

              Browse Products

              <ArrowRight size={20} />

            </button>

            <button className="flex items-center gap-3 rounded-full border border-zinc-300 bg-white px-8 py-5 text-lg font-semibold text-[#1F4AA8]">

              Request Quote

              <ArrowUpRight size={20} />

            </button>

          </div>

          <div className="mt-14 flex gap-14">

            <div>

              <h3 className="text-5xl font-bold text-[#1F4AA8]">
                12+
              </h3>

              <p className="mt-2 text-zinc-500">
                Years Trading
              </p>

            </div>

            <div>

              <h3 className="text-5xl font-bold text-[#1F4AA8]">
                40+
              </h3>

              <p className="mt-2 text-zinc-500">
                Countries Served
              </p>

            </div>

            <div>

              <h3 className="text-5xl font-bold text-[#1F4AA8]">
                5k+
              </h3>

              <p className="mt-2 text-zinc-500">
                SKUs Sourced
              </p>

            </div>

          </div>

        </div>

        {/* RIGHT */}

        <div className="relative">

          <div className="relative h-[760px] w-full overflow-hidden rounded-[36px] bg-gradient-to-br from-blue-50 via-white to-blue-100 shadow-xl">

  <div className="absolute inset-0 flex items-center justify-center text-zinc-400">
    Hero Image
  </div>

</div>

          <div className="absolute bottom-10 left-10 flex w-[340px] items-center gap-5 rounded-[28px] bg-white p-6 shadow-2xl">

            <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-[#1F4AA8] text-white">

              <ShieldCheck size={32} />

            </div>

            <div>

              <h4 className="text-lg font-bold text-[#1F4AA8]">

                Certified Quality

              </h4>

              <p className="mt-1 text-sm leading-6 text-zinc-500">

                CE • RoHS • ISO compliant products.

              </p>

            </div>

          </div>

        </div>

      </div>

    </section>
  );
}