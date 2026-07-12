import { ArrowUpRight } from "lucide-react";

const products = [
  {
    name: "Premium Electronics",
    category: "Electronics",
    image: "/products/electronics.jpg",
  },
  {
    name: "Gaming Collection",
    category: "Gaming",
    image: "/products/gaming.jpg",
  },
  {
    name: "Mobile Accessories",
    category: "Accessories",
    image: "/products/mobile.jpg",
  },
  {
    name: "Smart Home",
    category: "Technology",
    image: "/products/smarthome.jpg",
  },
];

export default function Featured() {
  return (
    <section id="featured" className="bg-[#F7F9FC] py-28">
      <div className="mx-auto max-w-7xl px-6">

        <div className="flex items-end justify-between">

          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.25em] text-[#18479B]">
              Featured Products
            </p>

            <h2 className="mt-3 text-5xl font-bold text-[#18479B] lg:text-6xl">
              Explore our latest range.
            </h2>

            <p className="mt-6 max-w-2xl text-lg leading-8 text-zinc-600">
              Carefully sourced products designed for retailers,
              distributors and businesses.
            </p>
          </div>

          <button className="hidden rounded-full bg-[#18479B] px-7 py-4 text-white transition hover:bg-[#143A7D] lg:block">
            View All
          </button>

        </div>

        <div className="mt-16 grid gap-8 md:grid-cols-2 xl:grid-cols-4">

          {products.map((product) => (

            <div
              key={product.name}
              className="group overflow-hidden rounded-[32px] bg-white shadow-sm transition duration-300 hover:-translate-y-2 hover:shadow-xl"
            >

              <div className="relative h-80 overflow-hidden bg-zinc-100">

                <div className="absolute inset-0 flex items-center justify-center text-zinc-400">
                  Product Image
                </div>

              </div>

              <div className="p-7">

                <p className="text-sm font-semibold uppercase tracking-wide text-[#18479B]">
                  {product.category}
                </p>

                <h3 className="mt-2 text-2xl font-bold text-zinc-900">
                  {product.name}
                </h3>

                <button className="mt-8 flex items-center gap-2 font-semibold text-[#18479B]">

                  Learn More

                  <ArrowUpRight className="h-5 w-5 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />

                </button>

              </div>

            </div>

          ))}

        </div>

      </div>
    </section>
  );
}