"use client";

export default function Marquee() {
  const items = [
    "Worldwide Distribution",
    "Reliable Global Supplier",
    "Technology",
    "Consumer Products",
    "B2B Trading",
    "Electronics",
    "Accessories",
    "Gaming",
    "Toys",
  ];

  return (
    <section className="overflow-hidden border-y border-zinc-200 bg-white py-5">
      <div className="animate-marquee whitespace-nowrap">

        {[...items, ...items].map((item, i) => (
          <span
            key={i}
            className="mx-10 inline-flex items-center text-2xl font-semibold text-zinc-700"
          >
            {item}

            <span className="ml-10 text-[#2563EB]">•</span>
          </span>
        ))}

      </div>
    </section>
  );
}