"use client"

import { motion } from "framer-motion"

import { Award, MessageSquare, Lightbulb, Target, Heart } from "lucide-react"

const questions = [
  { icon: Lightbulb, q: "Ce que je retiens de cette journée en 1 phrase" },
  { icon: Target, q: "Le premier projet que j'initie dès demain" },
  { icon: MessageSquare, q: "Le blocage principal que j'anticipe" },
]

const modules = [
  "Fondamentaux & État de l'Art",
  "CNDP, Gouvernance & Confiance",
  "Architecture d'Intégration SI",
  "Atelier A — NLP Classification",
  "Atelier B — RAG Connaissance",
  "L'IA comme Outil du Développeur",
]

export function ClotureSection() {
  return (
    <section className="min-h-screen bg-[#FBFBFB] relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-[#4353FF]/5 via-transparent to-[#151D53]/5" />
      <div className="relative z-10 container mx-auto px-6 py-12 flex flex-col items-center justify-center min-h-screen">

        {/* Attestation */}
        <div className="gradient-mobiblanc rounded-2xl p-8 max-w-2xl w-full mb-10 text-center">
          <div className="w-16 h-16 rounded-xl bg-white/20 flex items-center justify-center mx-auto mb-4">
            <Award className="w-8 h-8 text-[#FBFBFB]" />
          </div>
          <h2 className="text-3xl font-bold text-[#FBFBFB] mb-2">Attestation de Formation</h2>
          <p className="text-[#FBFBFB]/80 text-lg mb-4">IA Opérationnelle &amp; Architecture SI</p>
          <p className="text-[#FBFBFB]/70 text-sm mb-6">Formation complète 8 heures · 6 modules · Présentiel</p>
          <div className="bg-white/10 rounded-xl p-4 text-left">
            <p className="text-xs text-[#FBFBFB]/70 font-medium mb-3 uppercase tracking-wide">Modules validés :</p>
            <div className="grid grid-cols-2 gap-1">
              {modules.map((m, i) => (
                <div key={i} className="flex items-center gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-[#FBFBFB]/60" />
                  <span className="text-xs text-[#FBFBFB]/80">{m}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Questions de clôture */}
        <div className="max-w-2xl w-full mb-10">
          <h3 className="text-xl font-bold text-[#191919] text-center mb-6">Tour de table final</h3>
          <div className="space-y-3">
            {questions.map(({ icon: Icon, q }, i) => (
              <div key={i} className="flex items-start gap-4 bg-white/80 backdrop-blur-md border border-[#191919]/5 rounded-2xl shadow-sm hover:shadow-md transition-shadow p-5 shadow-sm">
                <div className="w-10 h-10 rounded-xl gradient-mobiblanc flex items-center justify-center shrink-0">
                  <Icon className="w-5 h-5 text-[#FBFBFB]" />
                </div>
                <p className="text-[#191919] font-medium pt-2">{q}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Suivi post-formation */}
        <div className="max-w-2xl w-full text-center">
          <div className="flex items-center justify-center gap-2 mb-2">
            <Heart className="w-5 h-5 text-[#EF5A00]" />
            <p className="font-bold text-[#191919]">Suivi post-formation — 30 jours</p>
          </div>
          <p className="text-[#191919]/60 text-sm">Espace partagé pour questions, ressources complémentaires et accompagnement sur vos premiers projets IA FM6</p>
        </div>
      </div>
    </section>
  )
}
