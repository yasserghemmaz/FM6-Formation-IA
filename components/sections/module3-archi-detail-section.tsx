"use client"

import { motion } from "framer-motion"

import { Network, Globe, FileSearch, Database, MessageSquare, Layers, ArrowRight, CheckCircle2 } from "lucide-react"

const patterns = [
  {
    icon: Network,
    title: "Cartographie du SI FM6",
    desc: "SGA, GCA, Portail Adhérents, TGR, CMR, CNSS, Power BI — identification des 5 points d'injection IA prioritaires.",
    badge: "SI",
  },
  {
    icon: Globe,
    title: "Patterns d'intégration API",
    desc: "REST vs SOAP. API Gateway (rate limiting, OAuth2, circuit breaker). Le SI appelle l'IA comme n'importe quel service — pas de rupture d'architecture.",
    badge: "API",
  },
  {
    icon: FileSearch,
    title: "Architecture IDP",
    desc: "Pipeline : ingestion → OCR → extraction → validation → injection SI. Scores de confiance par champ. Seuil 85% = auto, < 85% = validation agent.",
    badge: "IDP",
  },
  {
    icon: Database,
    title: "Architecture RAG",
    desc: "Indexation vectorielle des procédures FM6. Embeddings → base vectorielle → LLM + grounding. Réponses avec citation de source obligatoire.",
    badge: "RAG",
  },
  {
    icon: MessageSquare,
    title: "Architecture NLP Multi-canal",
    desc: "5 canaux → normalisation → détection langue (fr/ar/darija) → classification → routage. Corpus darija à construire sur réclamations FM6.",
    badge: "NLP",
  },
  {
    icon: Layers,
    title: "Hybride : recommandation FM6",
    desc: "Données sensibles on-premise (souveraineté Loi 09-08) + inférence modèles via Azure (chiffrement E2E). Meilleur compromis sécurité / déploiement.",
    badge: "Cloud",
  },
]

const idpPipeline = ["Ingestion", "OCR", "Extraction champs", "Validation règles", "Injection SGA"]
const ragPipeline = ["Chunking", "Embeddings", "Base vectorielle", "Prompt enrichi", "Réponse LLM + source"]

export function Module3ArchiDetailSection() {
  return (
    <section className="min-h-screen bg-[#FBFBFB] relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-[#4353FF]/5 via-transparent to-[#151D53]/5" />
      <div className="relative z-10 container mx-auto px-6 py-12">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center gap-3 mb-4">
            <span className="gradient-mobiblanc text-[#FBFBFB] px-4 py-1.5 pill text-sm font-semibold">
              Module 3 — 1h00 — 10h25 à 11h25
            </span>
            <span className="border border-[#191919]/20 text-[#191919]/60 px-3 py-1.5 pill text-xs">
              Architecture
            </span>
          </div>
          <h2 className="text-4xl lg:text-5xl font-bold text-[#191919] mb-3">
            Architecture d&apos;Intégration SI
          </h2>
          <p className="text-xl text-[#191919]/70">
            Le &ldquo;Comment&rdquo; connecter l&apos;IA au socle applicatif FM6 — SGA, GCA, Portail Adhérents
          </p>
        </div>

        {/* Patterns Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
          {patterns.map((p, i) => (
            <div key={i} className="bg-white/80 backdrop-blur-md border border-[#191919]/5 rounded-2xl shadow-sm hover:shadow-md transition-shadow p-5 shadow-sm hover:border-[#4353FF]/30 transition-all">
              <div className="flex items-start gap-3 mb-3">
                <div className="w-10 h-10 rounded-xl gradient-mobiblanc flex items-center justify-center shrink-0">
                  <p.icon className="w-5 h-5 text-[#FBFBFB]" />
                </div>
                <span className="text-xs bg-[#4353FF]/10 text-[#4353FF] px-2 py-0.5 rounded-full mt-1">{p.badge}</span>
              </div>
              <h4 className="font-bold text-[#191919] mb-2 text-sm">{p.title}</h4>
              <p className="text-xs text-[#191919]/60 leading-relaxed">{p.desc}</p>
            </div>
          ))}
        </div>

        {/* Pipelines visuels */}
        <div className="grid md:grid-cols-2 gap-4">
          {[
            { title: "Pipeline IDP", steps: idpPipeline, color: "[#4353FF]" },
            { title: "Pipeline RAG", steps: ragPipeline, color: "[#4353FF]" },
          ].map(({ title, steps }, i) => (
            <div key={i} className="bg-white/80 backdrop-blur-md border border-[#191919]/5 rounded-2xl shadow-sm hover:shadow-md transition-shadow p-5 shadow-sm">
              <h3 className="font-bold text-[#191919] mb-4 text-sm">{title}</h3>
              <div className="flex flex-wrap items-center gap-2">
                {steps.map((step, si) => (
                  <div key={si} className="flex items-center gap-2">
                    <span className="text-xs bg-[#191919]/5 text-[#191919] px-3 py-2 rounded-lg border border-[#191919]/10 font-medium">
                      {step}
                    </span>
                    {si < steps.length - 1 && <ArrowRight className="w-3 h-3 text-[#4353FF]" />}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
