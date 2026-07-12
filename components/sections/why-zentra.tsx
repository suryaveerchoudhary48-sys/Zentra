import {
  Globe,
  ShieldCheck,
  Truck,
  Boxes,
  ArrowUpRight,
} from "lucide-react";

const features = [
  {
    icon: Globe,
    title: "Curated Imports",
    description:
      "We carefully select premium technology, gaming products and lifestyle items from trusted international brands.",
  },
  {
    icon: ShieldCheck,
    title: "Quality Assurance",
    description:
      "Every product is checked before it reaches our customers to ensure quality and authenticity.",
  },
  {
    icon: Truck,
    title: "Fast Logistics",
    description:
      "Reliable shipping and secure packaging help every order arrive safely.",
  },
  {
    icon: Boxes,
    title: "Wide Product Range",
    description:
      "Discover electronics, gaming gear, accessories, collectibles and more in one place.",
  },
];

export default function WhyZentra() {
  return (
    <section className="bg-white py-28">
      <div className="mx-auto max-w-7xl px-6">

        <div className="rounded-[36px] bg-[#18479B] p-12 text-white lg:p-16">

          <div className="grid gap-16 lg:grid-cols-2">

            {/* Left */}

            <div>

              <p className="text-sm font-semibold uppercase tracking-[0.25em] text-blue-200">
                Why Zentra
              </p>

              <h2 className="mt-4 text-5xl font-bold leading-tight lg:text-6xl">
                Premium products. Curated from around the world.
              </h2>

              <p className="mt-8 max-w-xl text-lg leading-8 text-blue-100">
                Zentra brings together premium technology, gaming products, accessories and collectibles from trusted international brands, making global shopping simple and reliable.
              </p>

              <button className="mt-10 inline-flex items-center gap-3 rounded-full bg-white px-8 py-4 font-semibold text-[#18479B] transition hover:scale-[1.02]">
                Learn More
                <ArrowUpRight className="h-5 w-5" />
              </button>

            </div>

            {/* Right */}

            <div className="grid gap-6 sm:grid-cols-2">

              {features.map((feature) => (
                <div
                  key={feature.title}
                  className="rounded-3xl bg-white/10 p-7 backdrop-blur-sm"
                >
                  <feature.icon className="h-10 w-10 text-white" />

                  <h3 className="mt-6 text-2xl font-bold">
                    {feature.title}
                  </h3>

                  <p className="mt-4 leading-7 text-blue-100">
                    {feature.description}
                  </p>
                </div>
              ))}

            </div>

          </div>

        </div>

      </div>
    </section>
  );
}