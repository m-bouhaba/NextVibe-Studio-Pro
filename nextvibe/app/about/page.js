"use client";

import { useRouter } from "next/navigation";
import {
  Target,
  Lightbulb,
  Award,
  Users,
} from "lucide-react";

export default function AboutPage() {
  const router = useRouter();

  const values = [
    {
      icon: Award,
      title: "Qualité",
      description:
        "Nous visons l’excellence dans chaque projet, en respectant les standards les plus élevés de l’industrie.",
    },
    {
      icon: Lightbulb,
      title: "Innovation",
      description:
        "Nous restons à la pointe des technologies pour offrir des solutions modernes et performantes.",
    },
    {
      icon: Users,
      title: "Simplicité",
      description:
        "Nous créons des expériences claires et intuitives, faciles à utiliser pour tous.",
    },
  ];

  const technologies = [
    "Next.js",
    "React",
    "Tailwind CSS",
    "TypeScript",
    "Node.js",
    "PostgreSQL",
    "Figma",
    "Git",
  ];

  return (
    <div className=" pb-20">
      {/* HERO */}
      <section className="px-6 py-16 bg-gradient-to-br from-[#06B6D4]/10 to-white pt-40">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-[#1E1B4B]">
            À propos de NextVibe Studio
          </h1>
          <p className="mt-6 text-lg text-[#64748B] max-w-3xl mx-auto">
            Votre partenaire digital pour des solutions web modernes et performantes.
          </p>
        </div>
      </section>

      {/* MISSION */}
      <section className="py-20">
        <div className="max-w-4xl mx-auto px-6">
          <div className="flex items-center gap-4 mb-8">
            <div className="w-12 h-12 rounded-xl bg-[#06B6D4]/10 flex items-center justify-center">
              <Target className="w-6 h-6 text-[#06B6D4]" />
            </div>
            <h2 className="text-3xl font-bold text-[#1E1B4B]">
              Notre Mission
            </h2>
          </div>

          <p className="text-lg text-[#64748B] leading-relaxed mb-6">
            NextVibe Studio est une agence digitale spécialisée dans la création
            de sites web modernes et d’applications performantes. Notre mission
            est d’accompagner les entreprises dans leur transformation digitale
            grâce à des solutions innovantes et élégantes.
          </p>

          <p className="text-lg text-[#64748B] leading-relaxed">
            Nous combinons expertise technique et sens du design pour créer des
            expériences web qui dépassent les attentes de nos clients.
          </p>
        </div>
      </section>

      {/* VALEURS */}
      <section className="py-20 bg-[#F8FAFC]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-[#1E1B4B]">
              Nos Valeurs
            </h2>
            <p className="mt-4 text-lg text-[#64748B]">
              Les principes qui guident notre travail au quotidien.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {values.map((value, index) => {
              const Icon = value.icon;
              return (
                <div
                  key={index}
                  className="bg-white p-8 rounded-2xl shadow-sm hover:shadow-md transition"
                >
                  <div className="w-16 h-16 mx-auto mb-6 rounded-2xl bg-[#06B6D4]/10 flex items-center justify-center">
                    <Icon className="w-8 h-8 text-[#06B6D4]" />
                  </div>
                  <h3 className="text-xl font-semibold text-[#1E1B4B] text-center">
                    {value.title}
                  </h3>
                  <p className="mt-4 text-[#64748B] text-center">
                    {value.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* STACK */}
      <section className="py-20">
        <div className="max-w-5xl mx-auto px-6 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-[#1E1B4B]">
            Notre Stack Technique
          </h2>
          <p className="mt-4 text-lg text-[#64748B]">
            Des technologies modernes pour des performances durables.
          </p>

          <div className="mt-12 flex flex-wrap justify-center gap-4">
            {technologies.map((tech, index) => (
              <span
                key={index}
                className="px-6 py-3 rounded-full border border-[#1E1B4B]/10 text-[#1E1B4B] bg-white hover:bg-[#1E1B4B] hover:text-white transition"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20">
        <div className="max-w-5xl mx-auto px-6">
          <div className="bg-gradient-to-br from-[#1E1B4B] to-[#1E1A4D] rounded-3xl p-12 text-center">
            <h2 className="text-3xl md:text-4xl font-bold text-white">
              Travaillons ensemble
            </h2>
            <p className="mt-4 text-lg text-[#E5E7EB] max-w-2xl mx-auto">
              Vous avez un projet en tête ? Parlons-en et transformons vos idées
              en réalité.
            </p>
            <button
              onClick={() => router.push("/contact")}
              className="mt-8 bg-[#06B6D4] hover:bg-[#06B6D4]/90 text-white px-10 py-4 rounded-xl font-medium transition"
            >
              Contactez-nous
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
