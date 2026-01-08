"use client";
import Image from "next/image";
import {
  Zap,
  Search,
  Monitor,
  Code,
  Paintbrush,
  Smartphone,
} from "lucide-react";
import { useRouter } from "next/navigation";
export default function ServicesPage() {
  const router = useRouter();

  const services = [
    {
      icon: Monitor,
      title: "Sites vitrines",
      description:
        "Créez une présence en ligne professionnelle et engageante avec nos sites vitrines sur-mesure.",
      features: [
        { icon: Zap, text: "Design responsive pour tous les écrans" },
        { icon: Search, text: "SEO optimisé pour une meilleure visibilité" },
        { icon: Smartphone, text: "Performance élevée et chargement rapide" },
      ],
      image: "/vitrine.jpg", // tu peux mettre ton image locale
    },
    {
      icon: Code,
      title: "Applications web",
      description:
        "Développez des applications web modernes et performantes adaptées à vos besoins métier.",
      features: [
        { icon: Paintbrush, text: "Interfaces modernes et intuitives" },
        { icon: Code, text: "Technologies récentes et éprouvées" },
        { icon: Zap, text: "Scalabilité et maintenabilité" },
      ],
      image: "/web.jpg",
    },
    {
      icon: Paintbrush,
      title: "UI / UX Design",
      description:
        "Offrez à vos utilisateurs une expérience fluide et mémorable grâce à nos expertises en design.",
      features: [
        {
          icon: Paintbrush,
          text: "Expérience utilisateur centrée sur vos objectifs",
        },
        { icon: Monitor, text: "Design clair et cohérent" },
        { icon: Zap, text: "Parcours optimisé pour la conversion" },
      ],
      image: "/ui.jpg",
    },
  ];

  return (
    <div className="min-h-screen  pb-20">
      {/* HERO */}
      <section className="px-6 py-16 bg-gradient-to-br from-[#06B6D4]/10 to-white pt-40">
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="text-4xl sm:text-5xl font-bold text-[#1E1B4B] mb-6">
            Nos Services
          </h1>
          <p className="text-lg text-[#64748B] max-w-3xl mx-auto">
            Nous proposons des solutions digitales complètes pour accompagner
            votre croissance et renforcer votre présence en ligne.
          </p>
        </div>
      </section>

      {/* SERVICES DETAIL */}
      <section className="px-6 py-20">
        <div className="max-w-7xl mx-auto space-y-24">
          {services.map((service, index) => {
            const ServiceIcon = service.icon;
            const isEven = index % 2 === 0;

            return (
              <div
                key={index}
                className={`grid grid-cols-1 lg:grid-cols-2 gap-12 items-center ${
                  isEven ? "" : "lg:grid-flow-dense"
                }`}
              >
                {/* IMAGE */}
                <div className={`${isEven ? "" : "lg:col-start-2"}`}>
                  <div className="relative h-[400px] rounded-2xl overflow-hidden shadow-2xl">
                    <Image
                      src={service.image}
                      alt={service.title}
                      fill
                      className="object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#1E1B4B]/20 to-transparent"></div>
                  </div>
                </div>

                {/* CONTENT */}
                <div
                  className={`${isEven ? "" : "lg:col-start-1 lg:row-start-1"}`}
                >
                  <div className="w-16 h-16 bg-[#06B6D4]/10 rounded-2xl flex items-center justify-center mb-6">
                    <ServiceIcon className="w-8 h-8 text-[#06B6D4]" />
                  </div>
                  <h2 className="text-3xl sm:text-4xl font-bold text-[#1E1B4B] mb-4">
                    {service.title}
                  </h2>
                  <p className="text-lg text-[#64748B] mb-8">
                    {service.description}
                  </p>

                  <div className="space-y-4 mb-8">
                    {service.features.map((feature, idx) => {
                      const FeatureIcon = feature.icon;
                      return (
                        <div key={idx} className="flex items-start gap-3">
                          <div className="w-10 h-10 bg-[#06B6D4]/10 rounded-lg flex items-center justify-center flex-shrink-0 mt-0.5">
                            <FeatureIcon className="w-5 h-5 text-[#06B6D4]" />
                          </div>
                          <p className="text-[#64748B] pt-2">{feature.text}</p>
                        </div>
                      );
                    })}
                  </div>

                  <button
                    onClick={() => router.push("/contact")}
                    className="bg-[#06B6D4] hover:bg-[#06B6D4]/90 text-white px-8 py-3 rounded-lg font-medium transition"
                  >
                    Discuter de votre projet
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* CTA */}
      <section className="px-6 py-20">
        <div className="max-w-6xl mx-auto bg-gradient-to-br from-[#1E1B4B] to-[#1E1A4D] rounded-2xl p-12 text-center">
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
            Prêt à démarrer votre projet ?
          </h2>
          <p className="text-lg text-gray-200 mb-8 max-w-2xl mx-auto">
            Contactez-nous dès aujourd'hui pour discuter de vos besoins et
            obtenir un devis personnalisé.
          </p>
          <button
            onClick={() => router.push("/contact")}
            className="bg-[#06B6D4] hover:bg-[#06B6D4]/90 text-white px-8 py-3 rounded-lg font-medium transition"
          >
            Contactez-nous
          </button>
        </div>
      </section>
    </div>
  );
}
