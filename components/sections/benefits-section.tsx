"use client"

import { motion } from "framer-motion"

import { Clock, CheckCircle2, Shield, Brain, Target, FileText, BookOpen, ClipboardList, Scale, Network, BarChart3, FolderOpen, Award } from "lucide-react"

const benefitsList = [
  { icon: Clock, title: "Gain de temps majeur", desc: "Réduction des tâches de saisie et de tri pour les EAR", kpi: "Délai de traitement réduit" },
  { icon: CheckCircle2, title: "Qualité des données", desc: "Diminution des erreurs lors de la création et mise à jour des dossiers adhérents", kpi: "Taux d'erreur maîtrisé" },
  { icon: Shield, title: "Sécurisation technique", desc: "Maîtrise des prérequis d'architecture avant déploiement", kpi: "Loi 09-08 dès conception" },
  { icon: Brain, title: "Autonomie DSI", desc: "Capacité à évaluer, cadrer et piloter un projet IA", kpi: "Compétences +" },
  { icon: Target, title: "Alignement stratégique", desc: "Langage commun DSI-Métier pour accélérer les décisions", kpi: "-50% délais cadrage" },
]

const resourcesList = [
  { icon: FileText, title: "Support de formation", desc: "PDF/slides des 4 modules" },
  { icon: BookOpen, title: "Glossaire IA & Data", desc: "60 termes clés" },
  { icon: ClipboardList, title: "Fiches de cadrage", desc: "2 fiches : NLP (Réclamations) et RAG (PAR)" },
  { icon: Scale, title: "Checklist Loi 09-08", desc: "32 points de contrôle avant déploiement IA" },
  { icon: Shield, title: "Ébauche Charte IA FM6", desc: "Modèle inspiré des bonnes pratiques CNDP" },
  { icon: Network, title: "Architecture de référence", desc: "Schéma d'intégration IA dans le SI FM6" },
  { icon: BarChart3, title: "Benchmark organismes", desc: "Synthèse CNAF, NHS, SSA" },
  { icon: FolderOpen, title: "Template fiche projet", desc: "Document réutilisable pour soumission COMEX" },
]

export function BenefitsSection() {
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
        <div className="text-center mb-10">
          <span className="gradient-mobiblanc text-[#FBFBFB] px-6 py-2 pill text-sm font-semibold inline-block mb-4">
            Slide 8
          </span>
          <h2 className="text-4xl lg:text-5xl font-bold text-[#191919] mb-3">
            Bénéfices & Ressources
          </h2>
          <p className="text-xl text-[#191919]/70 max-w-2xl mx-auto">
            Compétences, livrables et impact mesurable pour votre DSI
          </p>
        </div>

        {/* Benefits - 5 horizontal cards */}
        <div className="mb-10">
          <h3 className="text-lg font-semibold text-[#191919] mb-4">Bénéfices pour la DSI</h3>
          <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-4">
            {benefitsList.map((benefit, index) => (
              <div key={index} className="bg-white/80 backdrop-blur-md border border-[#191919]/5 rounded-2xl shadow-sm hover:shadow-md transition-shadow p-5 shadow-sm">
                <div className="w-10 h-10 rounded-xl gradient-mobiblanc flex items-center justify-center mb-3">
                  <benefit.icon className="w-5 h-5 text-[#FBFBFB]" />
                </div>
                <h4 className="font-bold text-[#191919] text-sm mb-2">{benefit.title}</h4>
                <p className="text-xs text-[#191919]/60 mb-3 leading-relaxed">{benefit.desc}</p>
                <span className="inline-block bg-[#4353FF]/10 text-[#4353FF] px-3 py-1 rounded-full text-xs font-semibold">
                  {benefit.kpi}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Resources - 2x4 grid */}
        <div className="mb-10">
          <h3 className="text-lg font-semibold text-[#191919] mb-4">Key Takeaways</h3>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
            {resourcesList.map((resource, index) => (
              <div key={index} className="bg-white/80 backdrop-blur-md border border-[#191919]/5 rounded-2xl shadow-sm hover:shadow-md transition-shadow p-5 shadow-sm">
                <div className="flex items-center gap-3 mb-2">
                  <resource.icon className="w-5 h-5 text-[#4353FF]" />
                  <h4 className="font-semibold text-[#191919] text-sm">{resource.title}</h4>
                </div>
                <p className="text-xs text-[#191919]/60">{resource.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Suivi + Attestation */}
        <div className="grid md:grid-cols-2 gap-6">
          {/* Suivi */}
          <div className="bg-white/80 backdrop-blur-md border border-[#191919]/5 rounded-2xl shadow-sm hover:shadow-md transition-shadow p-6 shadow-sm">
            <h4 className="font-bold text-[#191919] mb-3 flex items-center gap-2">
              <FolderOpen className="w-5 h-5 text-[#4353FF]" />
              Suivi post-formation
            </h4>
            <p className="text-[#191919]/70 text-sm">
              Accès à un espace partagé pendant 30 jours pour questions et ressources complémentaires
            </p>
          </div>

          {/* Attestation */}
          <div className="gradient-mobiblanc rounded-2xl p-6">
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 rounded-xl bg-[#FBFBFB]/20 flex items-center justify-center">
                <Award className="w-7 h-7 text-[#FBFBFB]" />
              </div>
              <div>
                <h4 className="font-bold text-[#FBFBFB] text-lg">Attestation de Formation</h4>
                <p className="text-[#FBFBFB]/80 text-sm">Formation complète avec accompagnement post-formation de 30 jours</p>
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  )
}
