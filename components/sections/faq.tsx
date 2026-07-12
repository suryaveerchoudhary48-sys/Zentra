"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";

const faqs = [
  {
    question: "Are all your products authentic?",
    answer:
      "Yes. Every product sold by Zentra is sourced from trusted international brands and suppliers to ensure authenticity and quality.",
  },
  {
    question: "Do you ship across India?",
    answer:
      "Yes, we deliver across India with secure packaging and reliable courier partners.",
  },
  {
    question: "How long does delivery take?",
    answer:
      "Delivery times vary depending on the product, but most orders arrive within the estimated timeframe shown during purchase.",
  },
  {
    question: "Can I request a product that isn't listed?",
    answer:
      "Absolutely. If you're looking for a specific imported product, contact us and we'll let you know if we can source it.",
  },
  {
    question: "How can I contact Zentra?",
    answer:
      "You can reach us through WhatsApp, email or the contact form on our website. We'll get back to you as quickly as possible.",
  },
];

export default function FAQ() {
  const [open, setOpen] = useState(0);

  return (
    <section id="faq" className="bg-white py-28">
      <div className="mx-auto max-w-5xl px-6">
        <p className="text-sm font-semibold uppercase tracking-[0.25em] text-[#18479B]">
          FAQ
        </p>

        <h2 className="mt-3 text-5xl font-bold text-[#18479B] lg:text-6xl">
          Frequently asked questions.
        </h2>

        <p className="mt-6 max-w-2xl text-lg leading-8 text-zinc-600">
          Everything you need to know before placing an order with Zentra.
        </p>

        <div className="mt-14 space-y-5">
          {faqs.map((faq, index) => (
            <div
              key={faq.question}
              className="overflow-hidden rounded-3xl border border-zinc-200 bg-white transition hover:border-[#18479B]"
            >
              <button
                onClick={() =>
                  setOpen(open === index ? -1 : index)
                }
                className="flex w-full items-center justify-between px-8 py-7 text-left"
              >
                <span className="text-xl font-semibold text-zinc-900">
                  {faq.question}
                </span>

                <ChevronDown
                  className={`h-6 w-6 text-[#18479B] transition-transform duration-300 ${
                    open === index ? "rotate-180" : ""
                  }`}
                />
              </button>

              {open === index && (
                <div className="border-t border-zinc-200 px-8 py-6">
                  <p className="leading-8 text-zinc-600">
                    {faq.answer}
                  </p>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}