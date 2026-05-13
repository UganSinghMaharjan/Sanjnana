import Link from "next/link";

const navLinks = [
  { label: "Privacy Policy", href: "#" },
  { label: "Terms of Use", href: "#" },
  { label: "Careers", href: "#" },
  { label: "Global Network", href: "#" },
  { label: "Contact", href: "#" },
];

export default function Footer() {
  return (
    <footer className="w-full bg-[#0F172A] border-t border-[#1E293B]">
      <div className="max-w-[1280px] mx-auto px-8 py-12 flex flex-col md:flex-row justify-between items-center gap-8">
        {/* Brand & Copyright */}
        <div>
          <span className="font-['Inter'] text-lg font-light text-white">
            SañJñāNā Development
          </span>
          <p className="font-['Inter'] text-sm mt-2 text-[#94A3B8]">
            © 2024 SañJñāNā Development. All rights reserved.
          </p>
        </div>

        {/* Nav Links */}
        <nav className="flex flex-wrap justify-center gap-6">
          {navLinks.map(({ label, href }) => (
            <Link
              key={label}
              href={href}
              className="font-['Inter'] text-sm text-[#94A3B8] hover:text-[#93C5FD] transition-colors duration-200"
            >
              {label}
            </Link>
          ))}
        </nav>
      </div>
    </footer>
  );
}
