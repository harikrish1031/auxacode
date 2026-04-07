import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="flex items-center justify-between px-8 py-4 bg-slate-950 text-white shadow-[0_8px_30px_rgba(0,0,0,0.45)]">

      {/* Logo */}
      <Link href="/" className="text-2xl font-bold tracking-wide text-[#b5b5b5]">
        GYM NATION
      </Link>

      {/* Menu */}
      <ul className="hidden md:flex gap-8 text-sm font-medium text-gray-300">
        <li>
          <Link href="/" className="hover:text-[#b5b5b5]">
            Home
          </Link>
        </li>
        <li>
          <Link href="/programs" className="hover:text-[#b5b5b5]">
            Programs
          </Link>
        </li>
        <li>
          <Link href="/pricing" className="hover:text-[#b5b5b5]">
            Pricing
          </Link>
        </li>
        <li>
          <Link href="/contact" className="hover:text-[#b5b5b5]">
            Contact
          </Link>
        </li>
      </ul>

      {/* CTA Button */}
      <Link href="/contact" className="bg-[#d4af37] text-black px-5 py-2 rounded-full font-semibold hover:bg-[#b48d2d]">
        Try Free Session
      </Link>

    </nav>
  );
}


