"use client"

import { motion } from "framer-motion"

import { Shield, Scale, Lock, Eye, FileCheck, Users, AlertTriangle, CheckCircle2 } from "lucide-react"

const objectives = [
  "Comprendre les obligations de la Loi 09-08 et leur application aux projets IA",
  "Maîtriser les principes de Privacy-by-Design et Data Protection",
  "Identifier les risques éthiques et mettre en place une gouvernance IA responsable",
]

const topics = [
  { icon: Scale, title: "Loi 09-08 : obligations", desc: "Droits des adhérents (accès, rectification, opposition), déclarations CNDP, sanctions encourues", detail: "Chaque projet IA doit faire l'objet d'une demande d'autorisation préalable auprès de la CNDP si des données personnelles sont traitées." },
  { icon: Lock, title: "Privacy-by-Design", desc: "Minimisation des données, durée de conservation des logs IA, droit à l'effacement", detail: "L'IA doit être conçue dès le départ pour ne consommer que les données strictement nécessaires au résultat." },
  { icon: Eye, title: "Anonymisation & pseudonymisation", desc: "Masquage CIN/affiliation, k-anonymité, differential privacy pour les datasets", detail: "Remplacer les noms par des IDs aléatoires avant d'envoyer le texte à un modèle externe pour empêcher toute identification." },
  { icon: AlertTriangle, title: "Biais algorithmiques", desc: "Détection, mesure et mitigation des biais dans les modèles IA", detail: "S'assurer qu'une réclamation d'un adhérent en zone rurale n'est pas traitée avec un niveau de priorité inférieur par erreur." },
  { icon: FileCheck, title: "Charte IA FM6", desc: "Principes directeurs, engagements éthiques, transparence algorithmique", detail: "Un document opposable qui formalise l'engagement de la FM6 envers ses adhérents sur l'usage de leurs données." },
  { icon: Users, title: "Comité de gouvernance", desc: "Composition, rôles, processus de validation des cas d'usage IA", detail: "Instance pluridisciplinaire (Métier, DSI, Juridique) qui donne le GO/NOGO sur le déploiement d'une solution IA." },
]

const activities = [
  { type: "Checklist", title: "Audit Loi 09-08", desc: "Application de la checklist de conformité aux cas d'usage FM6 identifiés" },
  { type: "Atelier", title: "Analyse de risques", desc: "Identification des risques éthiques et juridiques sur un cas concret" },
]

export function Module2CndpSection() {
  return (
    <section className="min-h-screen bg-[#FBFBFB] relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-[#4353FF]/5 via-transparent to-[#151D53]/5" />
      
      <div className="relative z-10 container mx-auto px-6 py-12">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center gap-4 mb-4">
            <span className="gradient-mobiblanc text-[#FBFBFB] px-4 py-1.5 pill text-sm font-semibold">
              Module 2 — 40 min — 09h30 à 10h10
            </span>
          </div>
          <h2 className="text-4xl lg:text-5xl font-bold text-[#191919] mb-3">
            CNDP, Gouvernance & Confiance
          </h2>
          <p className="text-xl text-[#191919]/70">
            Garantir un déploiement IA éthique, sécurisé et conforme à la Loi 09-08
          </p>
        </div>

        {/* Objectives */}
        <div className="bg-[#FBFBFB] border border-[#4353FF]/20 rounded-2xl p-5 mb-8 shadow-sm">
          <h3 className="text-base font-bold text-[#191919] mb-3 flex items-center gap-2">
            <Shield className="w-5 h-5 text-[#4353FF]" />
            Objectifs du module
          </h3>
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
            <div key={index} className="bg-white/80 backdrop-blur-md border border-[#191919]/5 rounded-2xl shadow-sm hover:shadow-md transition-shadow p-6 shadow-sm hover:border-[#4353FF]/30 transition-all">
              <div className="w-12 h-12 rounded-xl bg-[#4353FF]/10 flex items-center justify-center mb-4">
                <topic.icon className="w-6 h-6 text-[#4353FF]" />
              </div>
              <h4 className="font-bold text-[#191919] mb-2">{topic.title}</h4>
              <p className="text-sm text-[#191919]/60 leading-relaxed">{topic.desc}</p>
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
