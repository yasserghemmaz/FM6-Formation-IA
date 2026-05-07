"use client"

import { motion } from "framer-motion"

import { Languages, BookA, ArrowRight, Zap, Database, GitMerge } from "lucide-react"

const challenges = [
  {
    icon: Languages,
    title: "Le Défi Linguistique FM6",
    desc: "Les réclamations arrivent souvent en texte libre mélangeant Arabe classique, Français et Darija. La précision des modèles standards chute autour de 70% sur la Darija brute."
  }
]

const solutions = [
  {
    title: "1. Traduction Intermédiaire (Quick Win)",
    desc: "Utiliser un modèle (ex: GPT-4o ou Azure Translator) pour traduire ou normaliser la Darija vers le Français ou l'Arabe classique avant classification.",
    icon: ArrowRight,
    color: "text-[#4353FF]",
    bg: "bg-[#4353FF]/10",
    border: "border-[#4353FF]/20"
  },
  {
    title: "2. Dictionnaire Métier Interne",
    desc: "Créer un lexique spécifique FM6 liant les expressions courantes en Darija (ex: 'rdatli', 't3tal') aux catégories métiers (Remboursement, Retard).",
    icon: BookA,
    color: "text-[#EF5A00]",
    bg: "bg-[#EF5A00]/10",
    border: "border-[#EF5A00]/20"
  },
  {
    title: "3. Fine-tuning Local (Long Terme)",
    desc: "Entraîner un petit modèle open source (ex: BERT multilingue) avec les milliers de réclamations historiques FM6 pour qu'il apprenne la sémantique locale.",
    icon: Database,
    color: "text-[#00875A]",
    bg: "bg-green-50",
    border: "border-green-200"
  }
]

export function Module4NlpDarijaSection() {
  return (
    <section className="min-h-screen bg-[#FBFBFB] relative overflow-hidden flex flex-col">
      <div className="absolute inset-0 bg-animate-gradient opacity-[0.02]" />
      
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }} className="flex-1 container mx-auto px-6 py-12 flex flex-col justify-center relative z-10">
        {/* Header */}
        <div className="max-w-4xl mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#4353FF]/10 text-[#4353FF] text-sm font-semibold mb-4">
            Module 4 — 1h15 — 11h25 à 12h40
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-[#191919] mb-4">
            Le Défi de la <span className="text-[#4353FF]">Darija</span>
          </h2>
          <p className="text-xl text-[#191919]/70">
            Stratégies d&apos;adaptation pour maintenir une précision supérieure à 90% sur le texte libre local.
          </p>
        </div>

        {/* Content */}
        <div className="grid lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Column - Challenge */}
          <div className="lg:col-span-4 space-y-6">
            <div className="bg-[#191919] rounded-2xl p-6 text-[#FBFBFB]">
              <Languages className="w-10 h-10 text-[#EF5A00] mb-4" />
              <h3 className="text-xl font-bold mb-3">Le Constat</h3>
              <p className="text-[#FBFBFB]/80 text-sm leading-relaxed mb-6">
                Les modèles NLP standards sont entraînés majoritairement sur de l&apos;anglais, du français et de l&apos;arabe classique. 
                L&apos;utilisation d&apos;expressions idiomatiques marocaines ou de l&apos;alphabet latin (franco-arabe) fait chuter le taux de confiance de classification de <span className="font-bold text-white">85% à moins de 70%</span>.
              </p>
              
              <div className="p-4 bg-[#FBFBFB]/10 rounded-xl border border-[#FBFBFB]/20">
                <div className="flex items-start gap-3">
                  <Zap className="w-5 h-5 text-[#EF5A00] shrink-0" />
                  <p className="text-sm font-medium">Impact direct : Plus d&apos;interventions manuelles nécessaires par les agents.</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column - Solutions */}
          <div className="lg:col-span-8">
            <h3 className="text-2xl font-bold text-[#191919] mb-6 flex items-center gap-2">
              <GitMerge className="w-6 h-6 text-[#4353FF]" />
              3 Stratégies de Mitigation
            </h3>
            
            <div className="space-y-4">
              {solutions.map((sol, index) => (
                <div key={index} className={`group relative p-6 rounded-2xl border ${sol.border} bg-white shadow-sm flex gap-4 items-start transition-all overflow-hidden`}>
                  <div className={`w-12 h-12 rounded-xl flex items-center justify-center shrink-0 ${sol.bg} transition-transform duration-300 group-hover:-translate-y-1`}>
                    <sol.icon className={`w-6 h-6 ${sol.color}`} />
                  </div>
                  <div className="flex-1">
                    <h4 className="text-lg font-bold text-[#191919] mb-2 transition-transform duration-300 group-hover:-translate-y-1">{sol.title}</h4>
                    <p className="text-[#191919]/70 text-sm transition-all duration-300 group-hover:opacity-0">{sol.desc}</p>
                    <div className="absolute inset-x-6 left-20 bottom-6 translate-y-8 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300 pr-6">
                      <p className={`text-sm ${sol.color} font-medium leading-relaxed`}>{sol.detail}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>
      </motion.div>
    </section>
  )
}
