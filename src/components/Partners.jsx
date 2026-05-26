const partners = [
  "GlobalShip",
  "TransOcean",
  "FastFreight",
  "CargoMax",
  "LogiPro",
  "ShipWise",
];

export default function Partners() {
  return (
    <section className="bg-gray-50 py-12 md:py-16">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        <p className="mb-8 text-center text-sm font-semibold uppercase tracking-widest text-gray-400">
          Our trusted partners
        </p>
        <div className="flex flex-wrap items-center justify-center gap-8 md:gap-12 lg:gap-16">
          {partners.map((name) => (
            <span
              key={name}
              className="text-lg font-bold uppercase tracking-wider text-gray-300 transition hover:text-gray-400 md:text-xl"
            >
              {name}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
