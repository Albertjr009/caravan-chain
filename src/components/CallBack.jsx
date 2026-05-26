import { useState } from "react";

export default function CallBack() {
  const [form, setForm] = useState({ name: "", email: "", phone: "" });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setForm({ name: "", email: "", phone: "" });
    setTimeout(() => setSubmitted(false), 4000);
  };

  return (
    <section id="callback" className="relative py-16 md:py-24">
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1578575437136-9a7d8607b626?w=1920&q=80')",
        }}
      />
      <div className="absolute inset-0 bg-navy/90" />

      <div className="relative mx-auto max-w-4xl px-4 text-center lg:px-8">
        <h2 className="text-2xl font-bold text-white md:text-3xl lg:text-4xl">
          Request a call back
        </h2>
        <p className="mx-auto mt-4 max-w-xl text-gray-400">
          Leave your details and our team will get back to you within 24 hours.
        </p>

        <form
          onSubmit={handleSubmit}
          className="mt-10 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-center"
        >
          <input
            type="text"
            name="name"
            placeholder="Your Name"
            value={form.name}
            onChange={handleChange}
            required
            className="w-full rounded border border-white/20 bg-white/10 px-4 py-3 text-sm text-white placeholder-gray-400 backdrop-blur-sm focus:border-orange focus:outline-none sm:max-w-[200px]"
          />
          <input
            type="email"
            name="email"
            placeholder="Your Email"
            value={form.email}
            onChange={handleChange}
            required
            className="w-full rounded border border-white/20 bg-white/10 px-4 py-3 text-sm text-white placeholder-gray-400 backdrop-blur-sm focus:border-orange focus:outline-none sm:max-w-[200px]"
          />
          <input
            type="tel"
            name="phone"
            placeholder="Your Phone"
            value={form.phone}
            onChange={handleChange}
            required
            className="w-full rounded border border-white/20 bg-white/10 px-4 py-3 text-sm text-white placeholder-gray-400 backdrop-blur-sm focus:border-orange focus:outline-none sm:max-w-[200px]"
          />
          <button
            type="submit"
            className="w-full rounded bg-orange px-8 py-3 text-sm font-bold text-white transition hover:bg-orange-dark sm:w-auto"
          >
            Submit
          </button>
        </form>

        {submitted && (
          <p className="mt-4 text-sm font-medium text-orange">
            Thank you! We will contact you shortly.
          </p>
        )}
      </div>
    </section>
  );
}
