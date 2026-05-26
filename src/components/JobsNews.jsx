export default function JobsNews() {
  return (
    <>
      <section id="jobs" className="scroll-mt-24 bg-white py-16 md:py-20">
        <div className="mx-auto max-w-7xl px-4 lg:px-8">
          <h2 className="text-2xl font-bold text-navy md:text-3xl">Careers at Caravan Chain</h2>
          <p className="mt-4 max-w-2xl text-gray-500">
            Join a global team driving innovation in logistics. We are always looking
            for talented professionals in operations, engineering, and customer success.
          </p>
          <a
            href="#callback"
            className="mt-6 inline-block rounded bg-orange px-6 py-2.5 text-sm font-bold text-white transition hover:bg-orange-dark"
          >
            View open positions
          </a>
        </div>
      </section>

      <section id="news" className="scroll-mt-24 bg-gray-50 py-16 md:py-20">
        <div className="mx-auto max-w-7xl px-4 lg:px-8">
          <h2 className="text-2xl font-bold text-navy md:text-3xl">Latest news</h2>
          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {[
              {
                title: "Caravan Chain expands to Asia-Pacific",
                date: "March 2026",
                excerpt: "New regional hubs open in Singapore and Tokyo to serve growing demand.",
              },
              {
                title: "Sustainability initiative launched",
                date: "February 2026",
                excerpt: "Our fleet transitions to low-emission vehicles across European routes.",
              },
              {
                title: "Award for supply chain excellence",
                date: "January 2026",
                excerpt: "Recognized as top logistics provider at the Global Trade Awards.",
              },
            ].map((item) => (
              <article
                key={item.title}
                className="rounded-lg border border-gray-100 bg-white p-6 shadow-sm"
              >
                <p className="text-xs font-semibold uppercase tracking-wider text-orange">
                  {item.date}
                </p>
                <h3 className="mt-2 font-bold text-navy">{item.title}</h3>
                <p className="mt-2 text-sm text-gray-500">{item.excerpt}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
