import { ArrowUpRight, MessageCircle } from "lucide-react";

export default function Contact() {
  return (
    <section className="bg-white py-28" id="contact">
      <div className="mx-auto max-w-7xl px-6">
        <div className="overflow-hidden rounded-[40px] bg-[#18479B] px-10 py-16 text-white lg:px-16 lg:py-20">

          <div className="grid items-center gap-12 lg:grid-cols-2">

            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.25em] text-blue-200">
                Get In Touch
              </p>

              <h2 className="mt-4 text-5xl font-bold leading-tight lg:text-6xl">
                Ready to shop with Zentra?
              </h2>

              <p className="mt-8 max-w-xl text-lg leading-8 text-blue-100">
                Whether you're looking for premium tech, gaming gear,
                accessories or collectibles, we're here to help you find
                exactly what you're looking for.
              </p>
            </div>

            <div className="flex flex-col gap-5 lg:items-end">

              <a
                href="#"
                className="inline-flex items-center justify-center gap-3 rounded-full bg-white px-8 py-5 text-lg font-semibold text-[#18479B] transition hover:scale-[1.02]"
              >
                <MessageCircle className="h-5 w-5" />
                WhatsApp Us
              </a>

              <a
                href="mailto:sales@zentra.trade"
                className="inline-flex items-center justify-center gap-3 rounded-full border border-white px-8 py-5 text-lg font-semibold text-white transition hover:bg-white hover:text-[#18479B]"
              >
                Email Us
                <ArrowUpRight className="h-5 w-5" />
              </a>

            </div>

          </div>

        </div>
      </div>
    </section>
  );
}