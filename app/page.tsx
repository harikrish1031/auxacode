import Link from "next/link";
import Navbar from "./components/Navbar";

export default function Home() {
  return (
    <main className="min-h-screen bg-[#121212] text-white">

      {/* Navbar */}
      <Navbar />

      {/* Hero Section */}
      <section className="relative h-[90vh] flex items-center justify-center text-center px-6 overflow-hidden">
        <div className="absolute inset-0">
          <div
            className="absolute inset-0 w-[150%] -left-[25%] bg-cover bg-center animate-slide-bg"
            style={{
              backgroundImage:
                "url('https://images.unsplash.com/photo-1554284126-aa88f22d8b74')",
            }}
          />
          <div className="absolute inset-0 bg-black/60" />
        </div>
        <div className="relative z-10 p-8 rounded-xl">
          <h2 className="text-5xl font-bold mb-4 drop-shadow-[0_25px_25px_rgba(0,0,0,0.45)]">
            Gym Nation Coimbatore
          </h2>
          <p className="text-gray-200 mb-6 max-w-xl drop-shadow-[0_15px_15px_rgba(0,0,0,0.3)]">
            Your fitness destination in SNS Kalvi Nagar with expert trainers, modern equipment, and real transformation programs.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mt-6">
            <Link
              href="/contact"
              className="bg-[#d4af37] text-black px-6 py-3 rounded-xl hover:bg-[#b48d2d] transition"
            >
              Join Now
            </Link>
            <Link
              href="/programs"
              className="rounded-xl border border-[#333333] px-6 py-3 text-[#c2c2c2] hover:bg-[#1a1a1a]/10 transition"
            >
              View Programs
            </Link>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="mt-24 px-6">
        <h2 className="text-3xl font-bold text-center mb-10 text-[#c2c2c2]">Benefits of Gym</h2>
        <div className="grid md:grid-cols-3 gap-8">
          {[
            {
              title: "Stronger Body",
              description: "Build muscle, improve endurance, and increase overall strength.",
            },
            {
              title: "Better Health",
              description: "Support your heart, metabolism, and immune system with regular workouts.",
            },
            {
              title: "Mental Clarity",
              description: "Reduce stress, boost mood, and sharpen focus with fitness routines.",
            },
          ].map((benefit) => (
            <div key={benefit.title} className="bg-[#121212] border border-gray-800 p-6 rounded-2xl text-center hover:scale-105 hover:shadow-2xl transition-transform duration-300">
              <h3 className="text-xl font-semibold mb-3 text-[#c2c2c2]">{benefit.title}</h3>
              <p className="text-gray-400">{benefit.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Programs Section */}
      <section id="programs" className="mt-24 px-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 mb-10">
          <div>
            <h2 className="text-3xl font-bold text-[#c2c2c2]">Our Programs</h2>
            <p className="text-slate-400 max-w-2xl mt-4">
              Training tracks for strength, cardio, mobility, and recovery — each built for members across Coimbatore.
            </p>
          </div>
          <Link
            href="/programs"
            className="inline-flex items-center justify-center rounded-full border border-[#333333] px-6 py-3 text-[#c2c2c2] hover:bg-[#1a1a1a]/10 transition"
          >
            Explore Full Programs
          </Link>
        </div>
        <div className="grid md:grid-cols-3 gap-8">
          {[
            {
              title: "Weight Training",
              img: "https://images.unsplash.com/photo-1583454110551-21f2fa2afe61",
            },
            {
              title: "Cardio Fitness",
              img: "https://images.unsplash.com/photo-1599058917212-d750089bc07e",
            },
            {
              title: "Yoga & Flexibility",
              img: "https://images.unsplash.com/photo-1552196563-55cd4e45efb3",
            },
          ].map((item) => (
            <div key={item.title} className="bg-[#121212] rounded-2xl overflow-hidden border border-gray-800 hover:scale-105 hover:shadow-2xl transition-transform duration-300">
              <img src={item.img} alt={item.title} className="h-48 w-full object-cover" />
              <div className="p-6">
                <h3 className="text-xl font-semibold mb-2 text-[#c2c2c2]">{item.title}</h3>
                <p className="text-gray-400">Achieve your goals with expert guidance.</p>
              </div>
            </div>
          ))}

        </div>
      </section>

      {/* Trainers Section */}
      <section className="mt-24 px-6">
        <h2 className="text-3xl font-bold text-center mb-10 text-[#c2c2c2]">Expert Trainers</h2>
        <div className="grid md:grid-cols-3 gap-8">
          {[
            {
              name: "Alex",
              role: "Strength Specialist",
              img: "https://randomuser.me/api/portraits/men/32.jpg",
              achievements: ["Certified Personal Trainer", "Powerlifting Champion", "5+ Years Experience"],
            },
            {
              name: "John",
              role: "Cardio Coach",
              img: "https://randomuser.me/api/portraits/men/44.jpg",
              achievements: ["Marathon Runner", "HIIT Specialist", "Nutrition Expert"],
            },
            {
              name: "Sarah",
              role: "Flexibility Mentor",
              img: "https://randomuser.me/api/portraits/women/65.jpg",
              achievements: ["Yoga Instructor", "Pilates Certified", "Wellness Coach"],
            },
          ].map((trainer) => (
            <div key={trainer.name} className="bg-[#121212] border border-gray-800 p-6 rounded-2xl text-center hover:scale-105 hover:shadow-2xl transition-transform duration-300">
              <img
                src={trainer.img}
                alt={trainer.name}
                className="w-20 h-20 mx-auto rounded-full mb-4 object-cover border-2 border-[#333333]"
              />
              <h3 className="text-xl font-semibold mb-2 text-[#c2c2c2]">{trainer.name}</h3>
              <p className="text-gray-400 mb-4">{trainer.role}</p>
              <ul className="text-sm text-gray-300 space-y-1">
                {trainer.achievements.map((achievement, i) => (
                  <li key={i} className="flex items-center justify-center gap-2">
                    <span className="text-[#e2be5b]">•</span>
                    {achievement}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* Pricing */}
      <section className="mt-24 px-6">
        <h2 className="text-3xl font-bold text-center mb-10 text-[#c2c2c2]">Pricing Plans</h2>
        <div className="grid md:grid-cols-3 gap-8">
          {[
            {
              plan: "Basic",
              price: "₹999",
              benefits: [
                "Access to gym floor",
                "Free fitness assessment",
                "Locker room access",
              ],
            },
            {
              plan: "Standard",
              price: "₹1999",
              benefits: [
                "Includes Basic benefits",
                "2 personal training sessions",
                "Weekly group classes",
              ],
            },
            {
              plan: "Premium",
              price: "₹2999",
              benefits: [
                "Includes Standard benefits",
                "Unlimited personal training",
                "Nutrition coaching + VIP support",
              ],
            },
          ].map((p) => (
            <div key={p.plan} className="bg-[#121212] border border-gray-800 p-6 rounded-2xl text-center hover:scale-105 hover:shadow-2xl transition-transform duration-300">
              <h3 className="text-xl font-semibold mb-2 text-[#c2c2c2]">{p.plan}</h3>
              <p className="text-3xl font-bold mb-4 text-white">{p.price}</p>
              <ul className="mb-6 space-y-3 text-left text-gray-300">
                {p.benefits.map((benefit) => (
                  <li key={benefit} className="flex items-start gap-3">
                    <span className="mt-1 inline-block h-2 w-2 rounded-full bg-amber-400" />
                    <span>{benefit}</span>
                  </li>
                ))}
              </ul>
              <Link href="/pricing" className="inline-flex items-center justify-center bg-[#d4af37] text-black px-4 py-2 rounded-lg hover:bg-[#b48d2d] transition">
                Choose Plan
              </Link>
            </div>
          ))}
        </div>
      </section>

      {/* Testimonials */}
      <section className="mt-24 px-6">
        <h2 className="text-3xl font-bold text-center mb-10 text-[#c2c2c2]">What Our Clients Say</h2>
        <div className="grid md:grid-cols-3 gap-8">
          {["Amazing gym!", "Best trainers!", "Loved the atmosphere!"].map((review, i) => (
            <div key={i} className="bg-[#121212] border border-gray-800 p-6 rounded-2xl shadow-lg">
              <p className="text-[#e5e5e5]">"{review}"</p>
              <p className="mt-4 text-sm text-gray-400">- Member</p>
            </div>
          ))}
        </div>
      </section>

      {/* Premium Health Tools */}
      <section className="mt-24 px-6">
        <div className="text-center mb-12">
          <span className="inline-block mb-4 px-4 py-2 text-xs uppercase tracking-[0.4em] text-[#c2c2c2] bg-[#1a1a1a]/10 rounded-full">
            Premium Features
          </span>
          <h2 className="text-4xl font-bold tracking-tight text-white">
            Advanced Health Tools
          </h2>
          <p className="mt-4 max-w-2xl mx-auto text-gray-400">
            Unlock personalized tracking and insights. Subscribe for just ₹500 to access all premium features.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {/* Calorie Tracker */}
          <div className="bg-[#121212] border border-gray-800 p-6 rounded-2xl shadow-2xl relative">
            <div className="absolute top-4 right-4 bg-[#121212] text-white px-2 py-1 rounded-full text-xs font-bold">
              PREMIUM
            </div>
            <h3 className="text-xl font-semibold mb-4 text-[#c2c2c2]">Calorie Tracker</h3>
            <p className="text-gray-400 text-sm mb-4">Track daily calorie intake and manage your diet.</p>
            <Link href="/programs" className="w-full inline-flex items-center justify-center bg-[#d4af37] text-black py-2 rounded-lg font-semibold hover:bg-[#b48d2d] transition">
              Unlock for ₹500
            </Link>
          </div>

          {/* Weight Tracking */}
          <div className="bg-[#121212] border border-gray-800 p-6 rounded-2xl shadow-2xl relative">
            <div className="absolute top-4 right-4 bg-[#121212] text-white px-2 py-1 rounded-full text-xs font-bold">
              PREMIUM
            </div>
            <h3 className="text-xl font-semibold mb-4 text-[#c2c2c2]">Weight Tracking</h3>
            <p className="text-gray-400 text-sm mb-4">Monitor your weight progress over time.</p>
            <Link href="/programs" className="w-full inline-flex items-center justify-center bg-[#d4af37] text-black py-2 rounded-lg font-semibold hover:bg-[#b48d2d] transition">
              Unlock for ₹500
            </Link>
          </div>

          {/* Diet Plans */}
          <div className="bg-[#121212] border border-gray-800 p-6 rounded-2xl shadow-2xl relative">
            <div className="absolute top-4 right-4 bg-[#121212] text-white px-2 py-1 rounded-full text-xs font-bold">
              PREMIUM
            </div>
            <h3 className="text-xl font-semibold mb-4 text-[#c2c2c2]">Diet Plans</h3>
            <p className="text-gray-400 text-sm mb-4">Get personalized diet plans and meal suggestions.</p>
            <Link href="/programs" className="w-full inline-flex items-center justify-center bg-[#d4af37] text-black py-2 rounded-lg font-semibold hover:bg-[#b48d2d] transition">
              Unlock for ₹500
            </Link>
          </div>
        </div>

        <div className="text-center mt-12">
          <Link href="/contact" className="bg-[#d4af37] text-black px-8 py-4 rounded-lg font-semibold hover:bg-[#b48d2d] transition text-lg inline-flex justify-center">
            Book a Free Trial
          </Link>
          <p className="text-gray-400 mt-4">One-time payment. Lifetime access.</p>
        </div>
      </section>

      {/* Inquiry Form */}
      <section className="mt-24 px-6">
        <div className="max-w-2xl mx-auto bg-[#121212] border border-gray-800 p-8 rounded-2xl shadow-2xl">
          <h2 className="text-3xl font-bold text-center mb-8 text-[#c2c2c2]">Get In Touch</h2>
          <p className="text-center text-gray-400 mb-8">Ready to start your fitness journey? Send us your inquiry and we'll get back to you soon!</p>
          <form className="space-y-6">
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">Name</label>
                <input
                  type="text"
                  className="w-full px-4 py-3 bg-gray-900 border border-gray-700 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-[#444444]"
                  placeholder="Your Name"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">Email</label>
                <input
                  type="email"
                  className="w-full px-4 py-3 bg-gray-900 border border-gray-700 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-[#444444]"
                  placeholder="your@email.com"
                />
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">Phone Number</label>
              <input
                type="tel"
                className="w-full px-4 py-3 bg-slate-900 border border-slate-700 rounded-lg text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-[#444444]"
                placeholder="9087657890"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">Message (Optional)</label>
              <textarea
                rows={4}
                className="w-full px-4 py-3 bg-gray-900 border border-gray-700 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-[#444444]"
                placeholder="Tell us about your goals..."
              />
            </div>
            <button
              type="submit"
              className="w-full bg-[#d4af37] text-black py-3 rounded-lg font-semibold hover:bg-[#b48d2d] transition"
            >
              Send Inquiry
            </button>
          </form>
        </div>
      </section>

      {/* Footer */}
      <footer className="mt-24 p-6 text-center text-gray-400 border-t border-gray-700">
        <div className="max-w-4xl mx-auto grid md:grid-cols-3 gap-8 mb-8">
          <div>
            <h3 className="text-[#c2c2c2] font-semibold mb-4">Location</h3>
            <p className="text-sm">Gym Nation<br />SNS Kalvi Nagar<br />Coimbatore, Tamil Nadu</p>
          </div>
          <div>
            <h3 className="text-[#c2c2c2] font-semibold mb-4">Contact</h3>
            <p className="text-sm">Phone: <a href="tel:9087657890" className="text-[#c2c2c2] hover:underline">9087657890</a><br />WhatsApp: <a href="https://wa.me/919087657890" className="text-[#c2c2c2] hover:underline">9087657890</a></p>
          </div>
          <div>
            <h3 className="text-[#c2c2c2] font-semibold mb-4">Hours</h3>
            <p className="text-sm">Mon-Fri: 5AM - 11PM<br />Sat-Sun: 6AM - 10PM</p>
          </div>
        </div>
        <p>© 2026 Gym Nation. All rights reserved.</p>
      </footer>

    </main>
  );
}


