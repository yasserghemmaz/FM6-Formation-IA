"use client"

import { motion } from "framer-motion"

import { Network, Globe, FileSearch, Database, MessageSquare, Users, CheckCircle2 } from "lucide-react"

const objectives = [
  "Concevoir l'IA comme service intégré dans le SI existant (non en silo)",
  "Maîtriser les patterns d'interconnexion API et les architectures IA",
  "Identifier les points d'injection IA dans l'écosystème SGA / GCA / Portail",
]

const topics = [
  { icon: Network, title: "Cartographie du SI FM6", desc: "SGA, GCA, Portail Adhérents, TGR, CMR, CNSS, Power BI — identification des points d'injection IA", detail: "L'intégration cible principalement le Système de Gestion des Adhérents (SGA) pour l'historique et le Portail pour le front-end." },
  { icon: Globe, title: "Patterns d'intégration API", desc: "REST vs SOAP, API Gateway, OAuth2, rate limiting, sécurisation des appels", detail: "Les appels IA sont encapsulés via une API Gateway interne pour contrôler les coûts et bloquer les requêtes malveillantes." },
  { icon: FileSearch, title: "Architecture IDP", desc: "Pipeline : ingestion - OCR - extraction - validation - injection SI", detail: "Permet de lire et classifier automatiquement les factures de soins et attestations, avec fallback humain si le score de confiance est <85%." },
  { icon: Database, title: "Architecture RAG", desc: "Indexation vectorielle des procédures FM6, moteur de recherche sémantique", detail: "Architecture sans fine-tuning : les documents restent dans une base locale sécurisée, seul le contexte pertinent est envoyé au LLM." },
  { icon: MessageSquare, title: "Architecture NLP multi-canal", desc: "Traitement des 5 canaux entrants. Gestion arabe/français/darija", detail: "Unifier l'expérience adhérent que la demande provienne par email, via le portail ou les réseaux sociaux." },
  { icon: Users, title: "Human-in-the-loop (HITL)", desc: "Seuils de confiance, interfaces de validation, escalade automatique", detail: "Règle d'or : l'IA propose, l'humain dispose. Aucune décision impactant un adhérent n'est prise sans validation humaine finale." },
]

const activities = [
  { type: "Atelier", title: "Cartographie SI", desc: "Positionner les points d'injection IA sur le schéma SI FM6" },
  { type: "Discussion", title: "Choix d'architecture", desc: "Arbitrage Cloud vs On-premise vs Hybride pour les cas d'usage FM6" },
]

export function Module3ArchiSection() {
  return (
    <section className="min-h-screen bg-[#FBFBFB] relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-[#4353FF]/5 via-transparent to-[#151D53]/5" />
      
      <div className="relative z-10 container mx-auto px-6 py-12">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center gap-4 mb-4">
            <span className="gradient-mobiblanc text-[#FBFBFB] px-4 py-1.5 pill text-sm font-semibold">
              Module 3 — 1h00 — 10h25 à 11h25
            </span>
          </div>
          <h2 className="text-4xl lg:text-5xl font-bold text-[#191919] mb-3">
            Architecture d&apos;Intégration SI
          </h2>
          <p className="text-xl text-[#191919]/70">
            Le &quot;Comment&quot; connecter l&apos;IA au socle applicatif FM6 — SGA, GCA, Portail Adhérents
          </p>
        </div>

        {/* Objectives */}
        <div className="bg-[#FBFBFB] border border-[#4353FF]/20 rounded-2xl p-5 mb-8 shadow-sm">
          <h3 className="text-base font-bold text-[#191919] mb-3">Objectifs du module</h3>
          <div className="grid md:grid-cols-3 gap-3">
            {objectives.map((obj, index) => (
              <div key={index} className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#4353FF] shrink-0 mt-0.5" />
                <span className="text-[#191919]/90 text-sm">{obj}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Topics Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
          {topics.map((topic, index) => (
            <div key={index} className="group relative bg-white/80 backdrop-blur-md border border-[#191919]/5 rounded-2xl shadow-sm hover:shadow-md transition-shadow p-6 overflow-hidden">
              <div className="w-12 h-12 rounded-xl gradient-mobiblanc flex items-center justify-center mb-4 transition-transform duration-300 group-hover:-translate-y-1">
                <topic.icon className="w-6 h-6 text-[#FBFBFB]" />
              </div>
              <h4 className="font-bold text-[#191919] mb-2 transition-transform duration-300 group-hover:-translate-y-1">{topic.title}</h4>
              <p className="text-sm text-[#191919]/60 leading-relaxed transition-all duration-300 group-hover:opacity-0">{topic.desc}</p>
              
              <div className="absolute inset-x-6 bottom-6 translate-y-8 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
                <p className="text-sm text-[#4353FF] font-medium leading-relaxed">{topic.detail}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Activities */}
        <div className="bg-[#FBFBFB] border border-[#4353FF]/20 rounded-2xl p-5 shadow-sm">
          <h3 className="text-base font-bold text-[#191919] mb-3">Activités pratiques</h3>
          <div className="grid md:grid-cols-2 gap-4">
            {activities.map((activity, index) => (
              <div key={index} className="bg-[#4353FF]/5 rounded-xl p-4 border border-[#4353FF]/20">
                <span className="inline-block bg-[#4353FF]/10 text-[#4353FF] px-3 py-1 rounded-full text-xs font-semibold mb-2">
                  {activity.type}
                </span>
                <h4 className="font-bold text-[#191919] mb-1">{activity.title}</h4>
                <p className="text-sm text-[#191919]/60">{activity.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
