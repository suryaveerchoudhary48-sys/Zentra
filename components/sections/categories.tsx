import { ArrowUpRight } from "lucide-react";

const categories = [
  {
    title: "Electronics",
    subtitle: "Smart gadgets & consumer electronics",
    image: "/categories/electronics.jpg",
    large: true,
  },
  {
    title: "Mobile Accessories",
    subtitle: "Chargers, cables & phone accessories",
    image: "/categories/mobile.jpg",
  },
  {
    title: "Computer Accessories",
    subtitle: "Keyboards, mice & productivity gear",
    image: "/categories/computer.jpg",
  },
  {
    title: "Gaming",
    subtitle: "Consoles, controllers & gaming gear",
    image: "/categories/gaming.jpg",
  },
  {
    title: "Toys & Collectibles",
    subtitle: "Premium toys and collectible products",
    image: "/categories/toys.jpg",
  },
];

export default function Categories() {
  return (
    <section className="bg-white py-28" id="categories">
      <div className="mx-auto max-w-7xl px-6">
        <p className="text-sm font-semibold uppercase tracking-[0.25em] text-[#18479B]">
          Categories
        </p>

        <h2 className="mt-3 max-w-3xl text-5xl font-bold leading-tight text-[#18479B] lg:text-6xl">
          Explore our product categories.
        </h2>

        <p className="mt-6 max-w-2xl text-lg leading-8 text-zinc-600">
          Browse our core product ranges sourced from trusted manufacturers around the world.
        </p>

        <div className="mt-16 grid grid-cols-12 gap-6">
          {categories.map((item) => (
            <div
              key={item.title}
              className={`group relative overflow-hidden rounded-[32px] ${
                item.large
                  ? "col-span-12 lg:col-span-6 h-[440px]"
                  : "col-span-12 md:col-span-6 lg:col-span-3 h-[440px]"
              }`}
            >
              <div className="absolute inset-0 bg-zinc-100 flex items-center justify-center text-zinc-400">
                Image Placeholder
              </div>

              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />

              <div className="absolute bottom-8 left-8 right-8 flex items-end justify-between text-white">
                <div>
                  <h3 className="text-3xl font-bold">{item.title}</h3>
                  <p className="mt-2 text-white/90">{item.subtitle}</p>
                </div>

                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-white text-[#18479B] transition-transform group-hover:scale-110">
                  <ArrowUpRight className="h-5 w-5" />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}