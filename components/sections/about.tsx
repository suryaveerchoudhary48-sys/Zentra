import { ArrowUpRight, Check } from "lucide-react";

const points = [
  "Premium imported technology",
  "Trusted international brands",
  "Secure packaging & delivery",
  "Responsive customer support",
];

export default function About() {
  return (
    <section className="bg-[#F7F9FC] py-28" id="about">
      <div className="mx-auto grid max-w-7xl items-center gap-20 px-6 lg:grid-cols-2">

        {/* Image */}

        <div className="relative overflow-hidden rounded-[36px] bg-zinc-100 h-[620px]">

          <div className="absolute inset-0 flex items-center justify-center text-zinc-400 text-xl">
            Company Image
          </div>

        </div>

        {/* Content */}

        <div>

          <p className="text-sm font-semibold uppercase tracking-[0.25em] text-[#18479B]">
            About Zentra
          </p>

          <h2 className="mt-4 text-5xl font-bold leading-tight text-[#18479B] lg:text-6xl">
            Bringing the world's best products to your doorstep.
          </h2>

          <p className="mt-8 text-lg leading-8 text-zinc-600">
            At Zentra, we believe premium products should be accessible without
            the hassle of international shopping. We carefully curate electronics,
            gaming gear, accessories and collectibles from trusted global brands
            and deliver them directly to customers in India.
          </p>

          <div className="mt-10 space-y-5">

            {points.map((point) => (
              <div key={point} className="flex items-center gap-4">

                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#18479B] text-white">
                  <Check className="h-5 w-5" />
                </div>

                <span className="text-lg font-medium text-zinc-800">
                  {point}
                </span>

              </div>
            ))}

          </div>

          <button className="mt-12 inline-flex items-center gap-3 rounded-full bg-[#18479B] px-8 py-4 text-white font-semibold transition hover:bg-[#143A7D]">
            Learn More
            <ArrowUpRight className="h-5 w-5" />
          </button>

        </div>

      </div>
    </section>
  );
}