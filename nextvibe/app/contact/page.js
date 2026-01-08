"use client";

import { useState } from "react";
import { Mail, Phone, MapPin } from "lucide-react";
import { toast } from "sonner";

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  /* ================= VALIDATION ================= */
  const validate = () => {
    const newErrors = {};

    if (!formData.name.trim()) {
      newErrors.name = "Le nom est obligatoire";
    }

    if (!formData.email.trim()) {
      newErrors.email = "L’email est obligatoire";
    } else if (
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)
    ) {
      newErrors.email = "Adresse email invalide";
    }

    if (!formData.message.trim()) {
      newErrors.message = "Le message est obligatoire";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  /* ================= HANDLERS ================= */
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });

    // reset erreur au changement
    setErrors({
      ...errors,
      [e.target.name]: "",
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!validate()) {
      // toast.error("Formulaire invalide",);
      return;
    }

    setIsSubmitting(true);

    setTimeout(() => {
      toast.success("Message envoyé avec succès", {
        description: "Nous vous répondrons très rapidement.",
      });

      setFormData({ name: "", email: "", message: "" });
      setIsSubmitting(false);
    }, 1000);
  };

  const contactInfo = [
    {
      icon: Mail,
      title: "Email",
      value: "contact@nextvibe.studio",
    },
    {
      icon: Phone,
      title: "Téléphone",
      value: "+212 600 00 00 00",
    },
    {
      icon: MapPin,
      title: "Localisation",
      value: "Casablanca, Maroc",
    },
  ];

  return (
    <div className=" pb-20">
      {/* HERO */}
      <section className="px-6 py-16 bg-gradient-to-br from-[#06B6D4]/10 to-white pt-40" >
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-[#1E1B4B]">
            Contactez-nous
          </h1>
          <p className="mt-6 text-lg text-[#64748B] max-w-3xl mx-auto">
            Vous avez un projet en tête ? N’hésitez pas à nous contacter.
          </p>
        </div>
      </section>

      {/* CONTACT */}
      <section className="py-20">
        <div className="max-w-6xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* INFOS */}
          <div>
            <h2 className="text-3xl font-bold text-[#1E1B4B] mb-6">
              Parlons de votre projet
            </h2>

            <div className="space-y-6">
              {contactInfo.map((info, index) => {
                const Icon = info.icon;
                return (
                  <div
                    key={index}
                    className="flex gap-4 bg-white p-6 rounded-2xl shadow-sm"
                  >
                    <div className="w-12 h-12 bg-[#06B6D4]/10 rounded-xl flex items-center justify-center">
                      <Icon className="w-6 h-6 text-[#06B6D4]" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-[#1E1B4B]">
                        {info.title}
                      </h3>
                      <p className="text-[#64748B]">{info.value}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* FORM */}
          <div className="bg-white rounded-3xl shadow-xl p-8">
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* NAME */}
              <div>
                <label className="font-medium text-[#1E1B4B]">
                  Nom complet
                </label>
                <input
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Nom & Prénom"
                  className={`mt-2 w-full rounded-xl border px-4 py-3 focus:outline-none
                    ${
                      errors.name
                        ? "border-red-500"
                        : "border-gray-200 focus:border-[#06B6D4]"
                    }`}
                />
                {errors.name && (
                  <p className="mt-1 text-sm text-red-500">{errors.name}</p>
                )}
              </div>

              {/* EMAIL */}
              <div>
                <label className="font-medium text-[#1E1B4B]">Email</label>
                <input
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="example@example.com"
                  className={`mt-2 w-full rounded-xl border px-4 py-3 focus:outline-none
                    ${
                      errors.email
                        ? "border-red-500"
                        : "border-gray-200 focus:border-[#06B6D4]"
                    }`}
                />
                {errors.email && (
                  <p className="mt-1 text-sm text-red-500">{errors.email}</p>
                )}
              </div>

              {/* MESSAGE */}
              <div>
                <label className="font-medium text-[#1E1B4B]">Message</label>
                <textarea
                  name="message"
                  rows={5}
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Décrivez votre projet..."
                  className={`mt-2 w-full rounded-xl border px-4 py-3 focus:outline-none
                    ${
                      errors.message
                        ? "border-red-500"
                        : "border-gray-200 focus:border-[#06B6D4]"
                    }`}
                />
                {errors.message && (
                  <p className="mt-1 text-sm text-red-500">
                    {errors.message}
                  </p>
                )}
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full bg-[#1E1B4B] hover:bg-[#1E1B4B]/90 text-white py-4 rounded-xl font-medium transition"
              >
                {isSubmitting ? "Envoi en cours..." : "Envoyer"}
              </button>
            </form>
          </div>
        </div>
      </section>
    </div>
  );
}
