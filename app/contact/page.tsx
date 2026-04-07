import Link from "next/link";

export default function ContactPage() {
  return (
    <main className="min-h-screen bg-[#121212] text-white py-16 px-6">
      <div className="mx-auto max-w-5xl">
        <div className="mb-10 text-center">
          <p className="text-sm uppercase tracking-[0.4em] text-[#b5b5b5]/80">Gym Nation Contact</p>
          <h1 className="mt-4 text-4xl font-bold text-[#c2c2c2]">Reach out and start training today.</h1>
          <p className="mt-4 text-slate-300 max-w-2xl mx-auto">
            Located in SNS Kalvi Nagar, Coimbatore. Call or message us on WhatsApp to book a free session with Gym Nation.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-3 mb-12">
          <div className="rounded-3xl border border-slate-800 bg-[#121212] p-8 shadow-2xl">
            <h2 className="text-xl font-semibold mb-4 text-[#c2c2c2]">Location</h2>
            <p className="text-slate-300">Gym Nation</p>
            <p className="text-slate-300">SNS Kalvi Nagar</p>
            <p className="text-slate-300">Coimbatore, Tamil Nadu</p>
          </div>
          <div className="rounded-3xl border border-slate-800 bg-[#121212] p-8 shadow-2xl">
            <h2 className="text-xl font-semibold mb-4 text-[#c2c2c2]">Phone</h2>
            <p className="text-slate-300"><a href="tel:9087657890" className="hover:text-[#b5b5b5]">9087657890</a></p>
            <p className="text-slate-300 mt-2">WhatsApp</p>
            <p className="text-[#c2c2c2]"><a href="https://wa.me/919087657890" className="hover:underline">9087657890</a></p>
          </div>
          <div className="rounded-3xl border border-slate-800 bg-[#121212] p-8 shadow-2xl">
            <h2 className="text-xl font-semibold mb-4 text-[#c2c2c2]">Hours</h2>
            <p className="text-slate-300">Mon-Fri: 5AM - 11PM</p>
            <p className="text-slate-300">Sat-Sun: 6AM - 10PM</p>
          </div>
        </div>

        <div className="rounded-3xl border border-slate-800 bg-[#121212] p-10 shadow-2xl">
          <h2 className="text-2xl font-semibold mb-6 text-[#c2c2c2]">Send a quick message</h2>
          <form className="grid gap-6">
            <input
              type="text"
              placeholder="Your Name"
              className="w-full rounded-3xl border border-slate-700 bg-slate-900 px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-[#444444]"
            />
            <input
              type="email"
              placeholder="Email address"
              className="w-full rounded-3xl border border-slate-700 bg-slate-900 px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-[#444444]"
            />
            <textarea
              rows={4}
              placeholder="Tell us what you want to achieve"
              className="w-full rounded-3xl border border-slate-700 bg-slate-900 px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-[#444444]"
            />
            <button className="inline-flex items-center justify-center rounded-full bg-[#d4af37] px-6 py-3 text-black font-semibold hover:bg-[#b48d2d] transition">
              Send Message
            </button>
          </form>
        </div>

        <div className="mt-12 text-center text-slate-400">
          <p>Prefer to speak directly? Call <a href="tel:9087657890" className="text-[#c2c2c2] hover:underline">9087657890</a>.</p>
          <p className="mt-3">Want to see the gym? <Link href="/" className="text-[#b5b5b5] hover:underline">Return to homepage</Link>.</p>
        </div>
      </div>
    </main>
  );
}


