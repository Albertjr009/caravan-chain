export default function Hero() {
  return (
    <section
      id="home"
      className="relative flex min-h-[520px] items-center bg-navy md:min-h-[600px] lg:min-h-[680px]"
    >
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=1920&q=80')",
        }}
      />
      <div className="absolute inset-0 bg-navy/75" />

      <div className="relative mx-auto max-w-7xl px-4 py-20 lg:px-8 lg:py-28">
        <div className="max-w-2xl">
          <h1 className="text-3xl font-extrabold leading-tight tracking-tight text-white sm:text-4xl md:text-5xl lg:text-[3.25rem] lg:leading-[1.15]">
            CONNECT YOUR BUSINESS TO A WORLD OF POSSIBILITIES
          </h1>
          <p className="mt-6 max-w-xl text-base leading-relaxed text-gray-300 md:text-lg">
            We deliver end-to-end logistics solutions — from warehousing and
            freight forwarding to global supply chain management — so your cargo
            reaches its destination safely, on time, every time.
          </p>
          <a
            href="#services"
            className="mt-8 inline-block rounded bg-orange px-8 py-3.5 text-sm font-bold uppercase tracking-wide text-white transition hover:bg-orange-dark"
          >
            Explore our services
          </a>
        </div>
      </div>
    </section>
  );
}
