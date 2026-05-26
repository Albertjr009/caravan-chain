import { useState } from "react";

const testimonials = [
  {
    quote:
      "Caravan Chain transformed our supply chain operations. Their reliability and attention to detail have made them an indispensable partner for our global trade business.",
    name: "Sarah Mitchell",
    title: "CEO, Mitchell Trading Co.",
  },
  {
    quote:
      "We have worked with many logistics providers, but none match the professionalism and speed of Caravan Chain. Our delivery times have improved by 40%.",
    name: "James Rodriguez",
    title: "Operations Director, Pacific Imports",
  },
  {
    quote:
      "From warehousing to last-mile delivery, Caravan Chain handles everything seamlessly. Their team is responsive, knowledgeable, and truly cares about our success.",
    name: "Elena Vasquez",
    title: "Supply Chain Manager, GlobalTech",
  },
];

export default function Testimonials() {
  const [current, setCurrent] = useState(0);
  const t = testimonials[current];

  const prev = () =>
    setCurrent((c) => (c === 0 ? testimonials.length - 1 : c - 1));
  const next = () =>
    setCurrent((c) => (c === testimonials.length - 1 ? 0 : c + 1));

  return (
    <section className="relative py-16 md:py-24">
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1521737711867-e3b97375f902?w=1920&q=80')",
        }}
      />
      <div className="absolute inset-0 bg-navy/85" />

      <div className="relative mx-auto grid max-w-7xl items-center gap-10 px-4 lg:grid-cols-2 lg:gap-16 lg:px-8">
        <div>
          <h2 className="text-2xl font-bold text-white md:text-3xl lg:text-4xl">
            What they say about us
          </h2>
          <p className="mt-4 max-w-md text-gray-400">
            Hear from the businesses that trust Caravan Chain to move their cargo
            across the globe.
          </p>
        </div>

        <div className="rounded-lg bg-white p-8 shadow-xl md:p-10">
          <svg
            className="h-10 w-10 text-orange/30"
            fill="currentColor"
            viewBox="0 0 24 24"
          >
            <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
          </svg>
          <p className="mt-4 text-base leading-relaxed text-gray-600 md:text-lg">
            {t.quote}
          </p>
          <div className="mt-6">
            <p className="font-bold text-orange">{t.name}</p>
            <p className="text-sm text-gray-500">{t.title}</p>
          </div>

          <div className="mt-8 flex gap-3">
            <button
              type="button"
              onClick={prev}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-gray-200 text-navy transition hover:border-orange hover:text-orange"
              aria-label="Previous testimonial"
            >
              <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
            </button>
            <button
              type="button"
              onClick={next}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-gray-200 text-navy transition hover:border-orange hover:text-orange"
              aria-label="Next testimonial"
            >
              <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
