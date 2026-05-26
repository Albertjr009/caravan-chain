export default function AboutUs() {
  return (
    <section id="about" className="bg-gray-50 py-16 md:py-24">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 lg:grid-cols-2 lg:gap-16 lg:px-8">
        {/* Image collage */}
        <div className="relative">
          <div className="overflow-hidden rounded-lg shadow-lg">
            <img
              src="https://images.unsplash.com/photo-1494412574643-9fa9667463e3?w=800&q=80"
              alt="Shipping containers at port"
              className="h-[400px] w-full object-cover md:h-[480px]"
            />
          </div>
          <div className="absolute -bottom-6 -right-4 w-48 overflow-hidden rounded-lg border-4 border-white shadow-xl md:w-56">
            <img
              src="https://images.unsplash.com/photo-1600880292203-757bb62b4baf?w=400&q=80"
              alt="Team working in office"
              className="h-36 w-full object-cover md:h-44"
            />
          </div>
          <div className="absolute left-6 top-6 flex h-24 w-24 flex-col items-center justify-center rounded-full bg-orange text-center text-white shadow-lg md:h-28 md:w-28">
            <span className="text-2xl font-extrabold leading-none md:text-3xl">5+</span>
            <span className="mt-1 text-[10px] font-semibold uppercase leading-tight md:text-xs">
              years of experience
            </span>
          </div>
        </div>

        {/* Content */}
        <div>
          <h2 className="text-2xl font-bold text-navy md:text-3xl lg:text-4xl">
            About us
          </h2>
          <p className="mt-4 text-lg font-semibold text-orange md:text-xl">
            Above all, we believe that real change is possible and that
            tomorrow can be better than today.
          </p>
          <p className="mt-6 text-sm leading-relaxed text-gray-500 md:text-base">
            Caravan Chain is a leading logistics company providing comprehensive
            supply chain solutions to businesses of all sizes. With over five years
            of industry experience, we combine cutting-edge technology with a
            dedicated team to deliver exceptional service across air, sea, and
            land freight.
          </p>
          <p className="mt-4 text-sm leading-relaxed text-gray-500 md:text-base">
            Our mission is to connect your business to a world of possibilities
            through reliable, transparent, and efficient logistics operations
            that drive growth and reduce costs.
          </p>
          <a
            href="#contacts"
            className="mt-8 inline-block rounded bg-orange px-7 py-3 text-sm font-bold text-white transition hover:bg-orange-dark"
          >
            Read more
          </a>
        </div>
      </div>
    </section>
  );
}
