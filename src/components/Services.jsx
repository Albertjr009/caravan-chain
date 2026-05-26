import { useState } from "react";

const services = [
  {
    id: 0,
    title: "Air Freight",
    image: "https://images.unsplash.com/photo-1436491865332-7a61a109cc05?w=800&q=80",
    description:
      "Fast and reliable air cargo services connecting major hubs worldwide. Ideal for time-sensitive shipments and high-value goods.",
  },
  {
    id: 1,
    title: "Sea Freight",
    image: "https://images.unsplash.com/photo-1494412574643-9fa9667463e3?w=800&q=80",
    description:
      "Cost-effective ocean freight solutions for bulk and containerized cargo. Full container load and less-than-container load options available.",
  },
  {
    id: 2,
    title: "Logistics & Aftermarket logistics",
    image: "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=800&q=80",
    description:
      "Comprehensive logistics and aftermarket support including warehousing, inventory management, and last-mile delivery for automotive and industrial sectors.",
  },
  {
    id: 3,
    title: "Road Transport",
    image: "https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?w=800&q=80",
    description:
      "Efficient overland trucking and distribution across regional and cross-border routes with real-time tracking and flexible scheduling.",
  },
];

export default function Services() {
  const [active, setActive] = useState(2);

  return (
    <section id="services" className="bg-navy">
      <div className="flex h-[500px] flex-col overflow-hidden md:h-[560px] md:flex-row lg:h-[620px]">
        {services.map((service) => {
          const isActive = active === service.id;
          return (
            <div
              key={service.id}
              className={`relative cursor-pointer overflow-hidden transition-all duration-500 ease-in-out ${
                isActive ? "md:flex-[2]" : "md:flex-1"
              }`}
              style={{ minHeight: isActive ? "280px" : "120px" }}
              onMouseEnter={() => setActive(service.id)}
              onClick={() => setActive(service.id)}
            >
              <img
                src={service.image}
                alt={service.title}
                className={`absolute inset-0 h-full w-full object-cover transition duration-500 ${
                  isActive ? "scale-105 blur-[2px]" : "scale-100"
                }`}
              />
              <div
                className={`absolute inset-0 transition duration-500 ${
                  isActive ? "bg-navy/80" : "bg-gradient-to-t from-navy/90 via-navy/40 to-transparent"
                }`}
              />

              <div className="relative flex h-full flex-col justify-end p-6 md:p-8">
                {isActive ? (
                  <div className="max-w-md animate-fade-in">
                    <h3 className="text-xl font-bold text-orange md:text-2xl lg:text-3xl">
                      {service.title}
                    </h3>
                    <p className="mt-4 text-sm leading-relaxed text-gray-300 md:text-base">
                      {service.description}
                    </p>
                    <a
                      href="#callback"
                      className="mt-6 inline-block rounded bg-orange px-6 py-2.5 text-sm font-bold text-white transition hover:bg-orange-dark"
                    >
                      Read more
                    </a>
                  </div>
                ) : (
                  <div className="flex items-center justify-between">
                    <h3 className="text-sm font-bold text-white md:text-base lg:text-lg">
                      {service.title}
                    </h3>
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-white/40 text-white">
                      <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                      </svg>
                    </span>
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
