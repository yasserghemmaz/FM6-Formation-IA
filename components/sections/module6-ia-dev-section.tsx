"use client"

import { motion } from "framer-motion"

import { Bot, FileText, BarChart, Shield, Lock, AlertTriangle, CheckSquare } from "lucide-react"

const objectives = [
  "Exploiter l'IA (Gemini, Claude) pour faciliter et accélérer les tâches quotidiennes de la DSI",
  "Maîtriser le prompt engineering adapté à la rédaction, l'analyse et la synthèse",
  "Garantir la sécurité absolue des données et le respect strict des normes CNDP",
]

const topics = [
  {
    icon: FileText,
    title: "Aide à la Rédaction",
    desc: "Génération de cahiers des charges, comptes-rendus techniques, et emails complexes en quelques secondes."
  },
  {
    icon: BarChart,
    title: "Analyse & Synthèse",
    desc: "Exploitation de rapports, logs d'erreurs anonymisés et documents volumineux pour extraire l'essentiel."
  },
  {
    icon: Bot,
    title: "Outils Grand Public vs Locaux",
    desc: "Gemini, Claude, et l'introduction à OpenClaude (interface locale) pour une portabilité sécurisée."
  },
  {
    icon: Shield,
    title: "Data Leakage & Shadow AI",
    desc: "Les dangers des fuites de données adhérents dans les LLM publics et comment les prévenir."
  },
  {
    icon: Lock,
    title: "Conformité CNDP",
    desc: "Méthodes d'anonymisation systématique et bonnes pratiques pour une IA 100% conforme Loi 09-08."
  },
]

const handsOn = {
  title: "Hands-on : Analyse et Synthèse Sécurisée d'un Incident DSI",
  desc: "Anonymisation manuelle d'un rapport contenant des données sensibles, puis utilisation d'un LLM pour générer un post-mortem technique conforme.",
  duration: "30 min"
}

export function Module6IaDevSection() {
  return (
    <section className="min-h-screen bg-[#FBFBFB] relative overflow-hidden flex flex-col">
      <div className="absolute inset-0 bg-animate-gradient opacity-[0.02]" />
      
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }} className="flex-1 container mx-auto px-6 py-12 flex flex-col justify-center relative z-10">
        {/* Header */}
        <div className="max-w-4xl mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#4353FF]/10 text-[#4353FF] text-sm font-semibold mb-4">
            Module 6 — 1h30 — 15h10 à 16h40
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-[#191919] mb-4">
            L&apos;IA au Quotidien pour la DSI
          </h2>
          <p className="text-xl text-[#191919]/70">
            Augmenter la performance et faciliter les tâches quotidiennes dans un cadre 100% sécurisé et conforme.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Left Column - Objectives & Hands-on */}
          <div className="space-y-8">
            <div>
              <h3 className="text-2xl font-bold text-[#191919] mb-6 flex items-center gap-2">
                <CheckSquare className="w-6 h-6 text-[#4353FF]" />
                Objectifs du module
              </h3>
              <div className="space-y-3">
                {objectives.map((obj, index) => (
                  <div key={index} className="flex items-start gap-3 bg-white p-4 rounded-xl border border-[#191919]/10 shadow-sm">
                    <span className="flex items-center justify-center w-6 h-6 rounded-full bg-[#4353FF]/10 text-[#4353FF] text-sm font-bold shrink-0">
                      {index + 1}
                    </span>
                    <p className="text-[#191919]/80 font-medium">{obj}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Hands-on Highlight */}
            <div className="bg-[#191919] p-6 rounded-2xl border border-[#191919]/10 shadow-lg relative overflow-hidden group">
              <div className="absolute top-0 right-0 w-32 h-32 bg-[#4353FF]/20 rounded-bl-full -mr-16 -mt-16 transition-transform group-hover:scale-110" />
              
              <div className="relative z-10">
                <div className="flex items-center gap-2 mb-4">
                  <span className="bg-[#4353FF] text-white text-xs font-bold px-2 py-1 rounded-md">
                    Activité pratique
                  </span>
                  <span className="text-white/60 text-sm flex items-center gap-1">
                    <AlertTriangle className="w-4 h-4" />
                    Hands-on {handsOn.duration}
                  </span>
                </div>
                
                <h4 className="text-xl font-bold text-white mb-2">
                  {handsOn.title}
                </h4>
                <p className="text-white/70 text-sm leading-relaxed">
                  {handsOn.desc}
                </p>
              </div>
            </div>
          </div>

          {/* Right Column - Topics Grid */}
          <div>
            <h3 className="text-2xl font-bold text-[#191919] mb-6">Au programme</h3>
            <div className="grid sm:grid-cols-2 gap-4">
              {topics.map((topic, index) => {
                const Icon = topic.icon
                return (
                  <div 
                    key={index}
                    className="group relative p-5 rounded-2xl border border-[#191919]/10 bg-white hover:shadow-md transition-shadow overflow-hidden"
                  >
                    <div className="w-10 h-10 rounded-xl bg-[#4353FF]/10 flex items-center justify-center mb-4 transition-transform duration-300 group-hover:-translate-y-1 group-hover:bg-[#4353FF]">
                      <Icon className="w-5 h-5 text-[#4353FF] group-hover:text-white transition-colors" />
                    </div>
                    <h4 className="font-bold text-[#191919] mb-2 transition-transform duration-300 group-hover:-translate-y-1">{topic.title}</h4>
                    <p className="text-sm text-[#191919]/60 leading-relaxed transition-all duration-300 group-hover:opacity-0">
                      {topic.desc}
                    </p>
                    <div className="absolute inset-x-5 bottom-5 translate-y-8 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
                      <p className="text-sm text-[#4353FF] font-medium leading-relaxed">{topic.detail}</p>
                    </div>
                  </div>
                )
              })}
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  )
}
