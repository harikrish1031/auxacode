import Link from "next/link";

export default function PricingPage() {
  const prices = [
    {
      title: "Starter",
      price: "₹999",
      summary: "Perfect for new members wanting full gym access.",
      features: ["Unlimited gym entry", "Intro assessment", "Locker access"],
    },
    {
      title: "Growth",
      price: "₹1999",
      summary: "Best for committed trainers with coach support.",
      features: ["Starter benefits", "2 PT sessions", "Weekly progress review"],
    },
    {
      title: "Elite",
      price: "₹2999",
      summary: "Complete premium package with nutrition and VIP support.",
      features: ["Growth benefits", "Unlimited coaching", "Diet planning"],
    },
  ];

  return (
    <main className="min-h-screen bg-[#121212] text-white py-16 px-6">
      <div className="mx-auto max-w-5xl">
        <div className="mb-10 text-center">
          <p className="text-sm uppercase tracking-[0.4em] text-[#b5b5b5]/80">Gym Nation Pricing</p>
          <h1 className="mt-4 text-4xl font-bold text-[#c2c2c2]">Simple membership plans for every schedule.</h1>
          <p className="mt-4 text-slate-300 max-w-2xl mx-auto">
            Choose the plan that fits your lifestyle, with fast access to coaching, classes, and premium tracking tools.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {prices.map((plan) => (
            <div key={plan.title} className="rounded-3xl border border-slate-800 bg-slate-950 p-8 shadow-2xl hover:-translate-y-1 transition-transform duration-300">
              <h2 className="text-2xl font-semibold mb-3 text-[#c2c2c2]">{plan.title}</h2>
              <p className="text-4xl font-bold mb-4 text-white">{plan.price}</p>
              <p className="text-slate-400 mb-6">{plan.summary}</p>
              <ul className="space-y-3 text-slate-300 mb-8">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-3">
                    <span className="mt-1 h-2 w-2 rounded-full bg-amber-400" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
              <Link
                href="/contact"
                className="inline-flex w-full items-center justify-center rounded-full bg-[#d4af37] px-6 py-3 font-semibold text-black hover:bg-[#b48d2d] transition"
              >
                Join {plan.title}
              </Link>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}


