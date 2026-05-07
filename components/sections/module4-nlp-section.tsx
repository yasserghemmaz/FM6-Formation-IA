"use client"

import { motion } from "framer-motion"

import { MessageSquare, ArrowRight, AlertTriangle, Zap } from "lucide-react"

const atelierA = {
  title: "NLP : Classification & Routage Intelligent",
  problem: "6 595 réclamations/an qualifiées manuellement sans grille standardisée (pain point #15). 5 canaux entrants non centralisés. Délai moyen : 19,27 jours. Plafond réglementaire : 60 jours.",
  solution: "Moteur NLP de classification multi-labels (nature + entité destinataire + priorité)",
  pipeline: ["Prétraitement", "Modèle de classification", "Règles de routage", "Notification agent", "Dashboard suivi"],
  kpis: [
    { value: "> 90%", label: "Précision classification" },
    { value: "< 5 sec", label: "Délai de routage" },
    { value: "< 10j", label: "Objectif délai" },
  ],
  note: "Gestion darija — enrichissement continu du corpus, seuil de confiance avec fallback humain"
}

const steps = [
  { title: "Analyse du corpus existant", desc: "Identifier les catégories de réclamations, volumes, patterns linguistiques" },
  { title: "Définition de la taxonomie", desc: "Nature, entité destinataire, priorité, canal d'origine" },
  { title: "Conception du pipeline NLP", desc: "Prétraitement, modèle, règles de routage, seuils de confiance" },
  { title: "Maquettage du dashboard", desc: "Interface de suivi temps réel pour les agents" },
]

export function Module4NlpSection() {
  return (
    <section className="min-h-screen bg-[#FBFBFB] relative overflow-hidden flex flex-col">
      <div className="absolute inset-0 bg-animate-gradient opacity-[0.02]" />
      <motion.div 
        initial={{ opacity: 0, y: 20 }} 
        animate={{ opacity: 1, y: 0 }} 
        transition={{ duration: 0.5, staggerChildren: 0.1 }} 
        className="container mx-auto px-6 py-12 flex-1 flex flex-col justify-center relative z-10"
      >
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center gap-4 mb-4">
            <span className="gradient-mobiblanc text-[#FBFBFB] px-4 py-1.5 pill text-sm font-semibold">
              Module 4 — 1h15 — 11h25 à 12h40
            </span>
          </div>
          <div className="flex items-center gap-4 mb-3">
            <div className="w-14 h-14 rounded-2xl gradient-mobiblanc flex items-center justify-center">
              <MessageSquare className="w-7 h-7 text-[#FBFBFB]" />
            </div>
            <div>
              <span className="text-sm bg-[#4353FF]/10 text-[#4353FF] px-3 py-1 rounded-full font-medium">Atelier A</span>
              <h2 className="text-3xl lg:text-4xl font-bold text-[#191919]">{atelierA.title}</h2>
            </div>
          </div>
          <p className="text-lg text-[#191919]/70">
            Co-conception d&apos;un moteur de classification automatique des réclamations FM6
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Left Column - Problem & Solution */}
          <div className="space-y-6">
            {/* Problem */}
            <div className="bg-[#EF5A00]/10 border border-[#EF5A00]/30 rounded-2xl p-6">
              <div className="flex items-center gap-2 mb-3">
                <AlertTriangle className="w-5 h-5 text-[#EF5A00]" />
                <p className="text-base font-bold text-[#EF5A00]">Problème identifié</p>
              </div>
              <p className="text-[#191919]/90 leading-relaxed">{atelierA.problem}</p>
            </div>

            {/* Solution */}
            <div className="bg-[#4353FF]/10 border border-[#4353FF]/30 rounded-2xl p-6">
              <div className="flex items-center gap-2 mb-3">
                <Zap className="w-5 h-5 text-[#4353FF]" />
                <p className="text-base font-bold text-[#4353FF]">Solution proposée</p>
              </div>
              <p className="text-[#191919]/90 leading-relaxed">{atelierA.solution}</p>
            </div>

            {/* Pipeline */}
            <div className="bg-white/80 backdrop-blur-md border border-[#191919]/5 rounded-2xl shadow-sm hover:shadow-md transition-shadow p-6 shadow-sm">
              <p className="text-base font-bold text-[#191919] mb-4">Pipeline technique</p>
              <div className="flex flex-wrap items-center gap-2">
                {atelierA.pipeline.map((step, i) => (
                  <div key={i} className="flex items-center gap-2">
                    <span className="text-sm bg-[#191919]/5 text-[#191919] px-3 py-2 rounded-lg border border-[#191919]/10 font-medium">{step}</span>
                    {i < atelierA.pipeline.length - 1 && <ArrowRight className="w-4 h-4 text-[#4353FF]" />}
                  </div>
                ))}
              </div>
            </div>

            {/* KPIs */}
            <div className="grid grid-cols-3 gap-4">
              {atelierA.kpis.map((kpi, i) => (
                <div key={i} className="bg-[#FBFBFB] border border-[#4353FF]/20 rounded-2xl p-4 text-center shadow-sm">
                  <p className="text-2xl font-bold text-[#4353FF]">{kpi.value}</p>
                  <p className="text-sm text-[#191919]/60">{kpi.label}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column - Workshop Steps */}
          <div className="bg-white/80 backdrop-blur-md border border-[#191919]/5 rounded-2xl shadow-sm hover:shadow-md transition-shadow p-6 shadow-sm">
            <h3 className="text-lg font-bold text-[#191919] mb-6">Déroulé de l&apos;atelier</h3>
            <div className="space-y-4">
              {steps.map((step, index) => (
                <div key={index} className="flex gap-4">
                  <div className="w-8 h-8 rounded-full gradient-mobiblanc flex items-center justify-center text-[#FBFBFB] font-bold text-sm shrink-0">
                    {index + 1}
                  </div>
                  <div>
                    <h4 className="font-bold text-[#191919] mb-1">{step.title}</h4>
                    <p className="text-sm text-[#191919]/60">{step.desc}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Note */}
            <div className="mt-6 bg-[#191919]/5 rounded-xl p-4 border border-[#191919]/10">
              <p className="text-sm text-[#191919]/70 italic">{atelierA.note}</p>
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  )
}
