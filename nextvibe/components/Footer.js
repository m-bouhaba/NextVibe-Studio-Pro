// components/Footer.js
export default function Footer() {
  return (
    <footer className="bg-[#1E1B4B] text-[#E5E7EB] py-16 mt-24">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-8">

        {/* BRAND */}
        <div>
          <h3 className="text-2xl font-bold text-white">NextVibe Studio</h3>
          <p className="mt-2 text-[#E5E7EB]">
            Agence digitale spécialisée dans la création de sites web modernes et performants.
          </p>
        </div>

        {/* NAVIGATION */}
        <div>
          <h4 className="text-lg font-semibold text-white mb-4">Navigation</h4>
          <ul className="space-y-2 text-[#E5E7EB]">
            <li>
              <a href="/services" className="hover:text-[#06B6D4] transition">Services</a>
            </li>
            <li>
              <a href="/about" className="hover:text-[#06B6D4] transition">À propos</a>
            </li>
            <li>
              <a href="/contact" className="hover:text-[#06B6D4] transition">Contact</a>
            </li>
          </ul>
        </div>

        {/* CONTACT */}
        <div>
          <h4 className="text-lg font-semibold text-white mb-4">Contact</h4>
          <p className="text-[#E5E7EB]">contact@nextvibe.studio</p>
          <p className="text-[#E5E7EB] mt-1">+33 1 23 45 67 89</p>
        </div>

      </div>

      {/* COPYRIGHT */}
      <div className="mt-12 text-center text-sm text-[#64748B]">
        © 2026 NextVibe Studio. Tous droits réservés.
      </div>
    </footer>
  );
}
