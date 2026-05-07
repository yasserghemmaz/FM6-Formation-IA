"use client"

import { motion } from "framer-motion"

import { Brain, Cpu, Languages, Eye, Sparkles, Flag, CheckCircle2 } from "lucide-react"

const objectives = [
  "Adopter un langage technique commun au sein de la DSI",
  "Évaluer la faisabilité des demandes métiers reçues par la DSI",
  "Distinguer les technologies IA pertinentes pour le contexte FM6",
]

const topics = [
  { icon: Brain, title: "IA prédictive vs IA générative", desc: "Différences, complémentarités, exemples concrets dans les organismes sociaux", detail: "L'IA prédictive anticipe (ex: prévision de charge), tandis que l'IA générative crée (ex: rédaction de courriers). Les deux sont complémentaires pour la FM6." },
  { icon: Cpu, title: "Machine Learning", desc: "Classification de flux entrants, détection d'anomalies dans les dossiers adhérents", detail: "En apprenant sur l'historique des dossiers FM6, le ML peut flagger automatiquement les dossiers incomplets avant traitement manuel." },
  { icon: Languages, title: "Deep Learning & NLP", desc: "Compréhension des emails et réclamations, gestion arabe/français/darija", detail: "Utilisation de réseaux de neurones profonds pour saisir les nuances linguistiques, incluant le franco-arabe spécifique aux réclamations locales." },
  { icon: Eye, title: "Vision par ordinateur (IDP)", desc: "Extraction automatique depuis CIN, attestations, formulaires scannés", detail: "La reconnaissance optique couplée à l'IA permet de structurer les données des factures cliniques pour accélérer le SGA." },
  { icon: Sparkles, title: "IA Générative & LLMs", desc: "GPT-4, Mistral, LLaMA : génération de réponses, moteur de connaissance interne", detail: "Déploiement de modèles capables de résumer des procédures complexes de 50 pages en quelques bullet points pour les agents." },
  { icon: Flag, title: "L'IA au Maroc", desc: "Stratégie Maroc IA 2030, Programme Jazari, cadre CNDP, souveraineté numérique", detail: "Alignement strict avec les directives nationales : hébergement local des données sensibles et usage éthique de l'IA." },
]

const activities = [
  { type: "Quiz", title: "Mythes et réalités de l'IA", desc: "10 questions pour auditer les représentations initiales" },
]

export function Module1Section() {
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
              Module 1 — 20 min — 09h10 à 09h30
            </span>
          </div>
          <h2 className="text-4xl lg:text-5xl font-bold text-[#191919] mb-3">
            Fondamentaux & État de l&apos;Art
          </h2>
          <p className="text-xl text-[#191919]/70">
            Le &quot;Pourquoi&quot; de l&apos;IA — Construire un socle de compréhension commun pour la DSI
          </p>
        </div>

        {/* Objectives */}
        <div className="bg-white/80 backdrop-blur-md border border-[#191919]/5 rounded-2xl shadow-sm hover:shadow-md transition-shadow p-6 mb-8 shadow-sm">
          <h3 className="text-lg font-bold text-[#191919] mb-4">Objectifs du module</h3>
          <div className="grid md:grid-cols-3 gap-4">
            {objectives.map((obj, index) => (
              <div key={index} className="flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-[#4353FF] shrink-0 mt-0.5" />
                <span className="text-[#191919]/90 text-sm">{obj}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Topics Grid 2x3 */}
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
        <div className="bg-white/80 backdrop-blur-md border border-[#191919]/5 rounded-2xl shadow-sm hover:shadow-md transition-shadow p-6 shadow-sm">
          <h3 className="text-lg font-bold text-[#191919] mb-4">Activité</h3>
          <div className="grid md:grid-cols-1 gap-4 max-w-xl">
            {activities.map((activity, index) => (
              <div key={index} className="bg-[#4353FF]/5 rounded-xl p-5 border border-[#4353FF]/20">
                <span className="inline-block bg-[#4353FF]/10 text-[#4353FF] px-3 py-1 rounded-full text-xs font-semibold mb-3">
                  {activity.type}
                </span>
                <h4 className="font-bold text-[#191919] mb-2">{activity.title}</h4>
                <p className="text-sm text-[#191919]/60">{activity.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </motion.div>
    </section>
  )
}
