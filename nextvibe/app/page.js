import Image from "next/image";
import Link from "next/link";
import { Zap, Palette, Rocket, Search } from "lucide-react";

export default function Home() {
  return (
    <main className="bg-white">
      {/* HERO SECTION */}
      <section className="max-w-7xl mx-auto px-6 py-24 grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
        {/* LEFT CONTENT */}
        <div>
          <h1 className="text-5xl md:text-5xl font-extrabold text-[#1E1B4B] leading-tight">
            Nous créons des expériences web modernes et performantes
          </h1>

          <p className="mt-6 text-lg text-[#64748B] max-w-xl">
            NextVibe Studio accompagne les entreprises dans la création de
            solutions digitales efficaces et élégantes.
          </p>

          {/* CTA BUTTONS */}
          <div className="mt-10 flex flex-wrap gap-4">
            <Link
              href="/services"
              className="px-6 py-3 rounded-lg bg-[#1E1B4B] text-white font-medium hover:opacity-90 transition"
            >
              Découvrir nos services
            </Link>

            <Link
              href="/contact"
              className="px-6 py-3 rounded-lg border border-[#1E1B4B] text-[#1E1B4B] font-medium hover:bg-[#1E1B4B] hover:text-white transition"
            >
              Nous contacter
            </Link>
          </div>
        </div>

        {/* RIGHT IMAGE */}
        <div className="flex justify-end">
          <Image
            src="/nextvibehero.jpg"
            alt="NextVibe Studio illustration"
            width={800}
            height={400}
            className="object-contain rounded-3xl"
            priority
          />
        </div>
      </section>
      {/* WHY NEXTVIBE SECTION */}
      <section className="bg-[#F8FAFC] py-24">
        <div className="max-w-7xl mx-auto px-6">
          {/* TITLE */}
          <div className="text-center max-w-3xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold text-[#1E1B4B]">
              Pourquoi NextVibe
            </h2>
            <p className="mt-4 text-lg text-[#64748B]">
              Notre approche combine expertise technique et sens du design pour
              des résultats exceptionnels.
            </p>
          </div>

          {/* CARDS */}
          <div className="mt-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {/* CARD 1 */}
            <div className="bg-white p-8 rounded-2xl shadow-sm hover:shadow-md transition">
              <div className="inline-flex p-3 rounded-xl bg-[#06B6D4]/10 mb-4">
                <Zap className="w-6 h-6 text-[#06B6D4]" />
              </div>
              <h3 className="text-lg font-semibold text-[#1E1B4B]">
                Performance optimisée
              </h3>
              <p className="mt-3 text-[#64748B]">
                Des sites rapides et efficaces pour une meilleure expérience
                utilisateur.
              </p>
            </div>

            {/* CARD 2 */}
            <div className="bg-white p-8 rounded-2xl shadow-sm hover:shadow-md transition">
              <div className="inline-flex p-3 rounded-xl bg-[#06B6D4]/10 mb-4">
                <Palette className="w-6 h-6 text-[#06B6D4]" />
              </div>
              <h3 className="text-lg font-semibold text-[#1E1B4B]">
                Design moderne
              </h3>
              <p className="mt-3 text-[#64748B]">
                Des interfaces élégantes et intuitives qui reflètent votre
                identité.
              </p>
            </div>

            {/* CARD 3 */}
            <div className="bg-white p-8 rounded-2xl shadow-sm hover:shadow-md transition">
              <div className="inline-flex p-3 rounded-xl bg-[#06B6D4]/10 mb-4">
                <Rocket className="w-6 h-6 text-[#06B6D4]" />  
              </div>
              <h3 className="text-lg font-semibold text-[#1E1B4B]">
                Technologies récentes
              </h3>
              <p className="mt-3 text-[#64748B]">
                Nous utilisons les dernières technologies web pour des solutions
                pérennes.
              </p>
            </div>

            {/* CARD 4 */}
            <div className="bg-white p-8 rounded-2xl shadow-sm hover:shadow-md transition">
              <div className="inline-flex p-3 rounded-xl bg-[#06B6D4]/10 mb-4">
                <Search className="w-6 h-6 text-[#06B6D4]"/>
              </div>
              <h3 className="text-lg font-semibold text-[#1E1B4B]">
                SEO Friendly
              </h3>
              <p className="mt-3 text-[#64748B]">
                Optimisation pour les moteurs de recherche dès la conception.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* SERVICES SECTION */}
      <section className="bg-white py-24">
        <div className="max-w-7xl mx-auto px-6">
          {/* TITLE */}
          <div className="text-center max-w-3xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold text-[#1E1B4B]">
              Nos Services
            </h2>
            <p className="mt-4 text-lg text-[#64748B]">
              Des solutions sur-mesure pour répondre à vos besoins digitaux.
            </p>
          </div>

          {/* CARDS */}
          <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* CARD 1 */}
            <div
              className="border border-gray-300 rounded-2xl p-8 
            hover:shadow-xl hover:-translate-y-2 transition-transform duration-300"
            >
              <h3 className="text-xl font-semibold text-[#1E1B4B]">
                Création de sites vitrines
              </h3>

              <p className="mt-4 text-[#64748B]">
                Sites web professionnels et sur-mesure pour valoriser votre
                entreprise en ligne.
              </p>

              <ul className="mt-6 space-y-3">
                <li className="flex items-start gap-2">
                  <span className="text-[#06B6D4]">•</span>
                  <span className="text-[#64748B]">Design responsive</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[#06B6D4]">•</span>
                  <span className="text-[#64748B]">SEO optimisé</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[#06B6D4]">•</span>
                  <span className="text-[#64748B]">Performance élevée</span>
                </li>
              </ul>

              <a
                href="/services"
                className="inline-block mt-6 font-medium text-[#06B6D4] hover:underline"
              >
                En savoir plus →
              </a>
            </div>

            {/* CARD 2 */}
            <div
              className="border border-gray-300 rounded-2xl p-8 
            hover:shadow-xl hover:-translate-y-2 transition-transform duration-300"
            >
              <h3 className="text-xl font-semibold text-[#1E1B4B]">
                Applications web modernes
              </h3>

              <p className="mt-4 text-[#64748B]">
                Solutions web interactives et performantes adaptées à vos
                besoins métier.
              </p>

              <ul className="mt-6 space-y-3">
                <li className="flex items-start gap-2">
                  <span className="text-[#06B6D4]">•</span>
                  <span className="text-[#64748B]">Interfaces modernes</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[#06B6D4]">•</span>
                  <span className="text-[#64748B]">Technologies récentes</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[#06B6D4]">•</span>
                  <span className="text-[#64748B]">Scalabilité</span>
                </li>
              </ul>

              <a
                href="/services"
                className="inline-block mt-6 font-medium text-[#06B6D4] hover:underline"
              >
                En savoir plus →
              </a>
            </div>

            {/* CARD 3 */}
            <div
              className="border border-gray-300 rounded-2xl p-8 
            hover:shadow-xl hover:-translate-y-2 transition-transform duration-300"
            >
              <h3 className="text-xl font-semibold text-[#1E1B4B]">
                UI / UX Design
              </h3>

              <p className="mt-4 text-[#64748B]">
                Conception d'expériences utilisateur fluides et engageantes.
              </p>

              <ul className="mt-6 space-y-3">
                <li className="flex items-start gap-2">
                  <span className="text-[#06B6D4]">•</span>
                  <span className="text-[#64748B]">Expérience utilisateur</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[#06B6D4]">•</span>
                  <span className="text-[#64748B]">Design clair</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[#06B6D4]">•</span>
                  <span className="text-[#64748B]">Parcours optimisé</span>
                </li>
              </ul>

              <a
                href="/services"
                className="inline-block mt-6 font-medium text-[#06B6D4] hover:underline"
              >
                En savoir plus →
              </a>
            </div>
          </div>
        </div>
      </section>
      <section
        className="py-24"
        style={{
          background: "linear-gradient(135deg, #1E1B4B 0%, #1E1A4D 100%)",
        }}
      >
        <div className="max-w-7xl mx-auto px-6 text-center">
          {/* TITLE */}
          <h2 className="text-4xl md:text-5xl font-bold text-white">
            Vous avez un projet digital ?
          </h2>

          {/* SUBTITLE */}
          <p className="mt-4 text-lg text-[#E5E7EB]">
            Discutons ensemble de vos objectifs et transformons vos idées en
            réalité.
          </p>

          {/* BUTTON */}
          <a
            href="/contact"
            className="inline-block mt-8 px-8 py-4 bg-[#06B6D4] text-white font-medium rounded-lg hover:opacity-90 transition"
          >
            Contactez-nous
          </a>
        </div>
      </section>
    </main>
  );
}
