import Link from "next/link";

export default function ProgramsPage() {
  const programs = [
    {
      title: "Strength Building",
      description: "Structured barbell and machine training to grow muscle, increase power, and build a permanent foundation.",
      details: ["Personalized strength cycles", "Progress tracking", "Expert form coaching"],
    },
    {
      title: "Cardio Performance",
      description: "High-intensity interval training, endurance sessions and recovery plans for better stamina and fat burn.",
      details: ["Treadmill and bike circuits", "Heart-rate guided sessions", "Group coaching"],
    },
    {
      title: "Mobility & Recovery",
      description: "Yoga, stretching and targeted mobility work to keep your body moving better every day.",
      details: ["Stretch flow classes", "Recovery routines", "Flexibility workshops"],
    },
    {
      title: "Nutrition Support",
      description: "Simple meal guidance and macro coaching to match your training and accelerate results.",
      details: ["Diet recommendations", "Healthy meal plans", "Weekly check-ins"],
    },
  ];

  return (
    <main className="min-h-screen bg-[#121212] text-white py-16 px-6">
      <div className="mx-auto max-w-5xl">
        <div className="mb-10 text-center">
          <p className="text-sm uppercase tracking-[0.4em] text-[#b5b5b5]/80">Gym Nation Programs</p>
          <h1 className="mt-4 text-4xl font-bold text-[#c2c2c2]">Choose the right training path for your goals.</h1>
          <p className="mt-4 text-slate-300 max-w-2xl mx-auto">
            From strength and fat loss to flexibility and recovery, every program is built for Gym Nation members in SNS Kalvi Nagar.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          {programs.map((program) => (
            <div key={program.title} className="rounded-3xl border border-slate-800 bg-slate-950 p-8 shadow-2xl hover:-translate-y-1 transition-transform duration-300">
              <h2 className="text-2xl font-semibold mb-4 text-[#c2c2c2]">{program.title}</h2>
              <p className="text-slate-300 mb-6">{program.description}</p>
              <ul className="space-y-3 text-slate-300">
                {program.details.map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <span className="mt-1 h-2 w-2 rounded-full bg-amber-400" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 text-center">
          <Link
            href="/contact"
            className="inline-flex items-center justify-center rounded-full bg-[#d4af37] px-8 py-4 text-black font-semibold hover:bg-[#b48d2d] transition"
          >
            Book a Free Trial Session
          </Link>
        </div>
      </div>
    </main>
  );
}


