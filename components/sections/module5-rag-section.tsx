"use client"

import { motion } from "framer-motion"

import { BookOpen, ArrowRight, AlertTriangle, Zap, Play } from "lucide-react"

const atelierB = {
  title: "RAG : Moteur de Connaissance PAR",
  problem: "Aucune FAQ dynamique ni base de connaissance partagée (pain point #7). Guide des fiches prestations non maintenu (pain point #6). Réponses hétérogènes entre les 18 EAR.",
  solution: "Moteur RAG — indexation vectorielle du référentiel de procédures (162 pages, 8 procédures) + LLM pour réponses en langage naturel avec citation de la source",
  pipeline: ["Chunking", "Embeddings", "Base vectorielle", "LLM + RAG", "Interface chatbot", "Logs"],
  kpis: [
    { value: "> 80%", label: "Résolution 1ère intention" },
    { value: "-40%", label: "Appels inter-agences" },
    { value: "> 4/5", label: "Satisfaction agent" },
  ],
  note: "Démonstration live d'un moteur RAG pré-chargé avec un extrait du référentiel FM6"
}

const steps = [
  { title: "Analyse du corpus documentaire", desc: "Identifier les procédures, manuels, FAQ existants à indexer" },
  { title: "Stratégie de chunking", desc: "Découpage intelligent par section, procédure, thématique" },
  { title: "Architecture RAG", desc: "Choix des embeddings, base vectorielle, modèle LLM" },
  { title: "Interface utilisateur", desc: "Chatbot pour les agents avec citations des sources" },
]

export function Module5RagSection() {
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
              Module 5 — 1h15 — 13h40 à 14h55
            </span>
          </div>
          <div className="flex items-center gap-4 mb-3">
            <div className="w-14 h-14 rounded-2xl gradient-mobiblanc flex items-center justify-center">
              <BookOpen className="w-7 h-7 text-[#FBFBFB]" />
            </div>
            <div>
              <span className="text-sm bg-[#4353FF]/10 text-[#4353FF] px-3 py-1 rounded-full font-medium">Atelier B</span>
              <h2 className="text-3xl lg:text-4xl font-bold text-[#191919]">{atelierB.title}</h2>
            </div>
          </div>
          <p className="text-lg text-[#191919]/70">
            Co-conception d&apos;un assistant intelligent basé sur le référentiel FM6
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
              <p className="text-[#191919]/90 leading-relaxed">{atelierB.problem}</p>
            </div>

            {/* Solution */}
            <div className="bg-[#4353FF]/10 border border-[#4353FF]/30 rounded-2xl p-6">
              <div className="flex items-center gap-2 mb-3">
                <Zap className="w-5 h-5 text-[#4353FF]" />
                <p className="text-base font-bold text-[#4353FF]">Solution proposée</p>
              </div>
              <p className="text-[#191919]/90 leading-relaxed">{atelierB.solution}</p>
            </div>

            {/* Pipeline */}
            <div className="bg-white/80 backdrop-blur-md border border-[#191919]/5 rounded-2xl shadow-sm hover:shadow-md transition-shadow p-6 shadow-sm">
              <p className="text-base font-bold text-[#191919] mb-4">Pipeline technique</p>
              <div className="flex flex-wrap items-center gap-2">
                {atelierB.pipeline.map((step, i) => (
                  <div key={i} className="flex items-center gap-2">
                    <span className="text-sm bg-[#191919]/5 text-[#191919] px-3 py-2 rounded-lg border border-[#191919]/10 font-medium">{step}</span>
                    {i < atelierB.pipeline.length - 1 && <ArrowRight className="w-4 h-4 text-[#4353FF]" />}
                  </div>
                ))}
              </div>
            </div>

            {/* KPIs */}
            <div className="grid grid-cols-3 gap-4">
              {atelierB.kpis.map((kpi, i) => (
                <div key={i} className="bg-[#FBFBFB] border border-[#4353FF]/20 rounded-2xl p-4 text-center shadow-sm">
                  <p className="text-2xl font-bold text-[#4353FF]">{kpi.value}</p>
                  <p className="text-sm text-[#191919]/60">{kpi.label}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column - Workshop Steps */}
          <div className="space-y-6">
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
            </div>

            {/* Demo Live Box */}
            <a 
              href="https://notebooklm.google.com/" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="block bg-[#4353FF]/10 border border-[#4353FF]/30 rounded-2xl p-6 hover:bg-[#4353FF]/20 transition-colors group cursor-pointer"
            >
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 rounded-full bg-[#4353FF] flex items-center justify-center group-hover:scale-110 transition-transform">
                  <Play className="w-5 h-5 text-[#FBFBFB]" />
                </div>
                <div>
                  <p className="font-bold text-[#191919]">Démonstration live</p>
                  <p className="text-sm text-[#191919]/60">Moteur RAG pré-chargé</p>
                </div>
              </div>
              <p className="text-sm text-[#191919]/80">{atelierB.note}</p>
            </a>
          </div>
        </div>
      </motion.div>
    </section>
  )
}
