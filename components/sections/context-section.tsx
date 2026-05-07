"use client"

import { motion } from "framer-motion"

const pillars = [
  { label: "Organisme para-public marocain", sub: "Œuvres sociales de l'Éducation-Formation" },
  { label: "Réseau EAR multi-régional", sub: "Entités Administratives Régionales" },
  { label: "SI multi-applicatif", sub: "SGA · GCA · Portail Adhérents · Power BI" },
  { label: "5 canaux entrants", sub: "Email · Portail · Accueil · Tel · Courrier" },
]

const objectives = [
  { num: "1", title: "Démystifier l'écosystème IA", desc: "Machine Learning vs IA Générative : aligner la DSI sur un langage technique commun" },
  { num: "2", title: "Maîtriser les architectures d'intégration", desc: "API REST/SOAP, RAG, IDP au sein du SI existant (SGA, GCA, Portail Adhérents)" },
  { num: "3", title: "Concevoir des solutions concrètes", desc: "Adresser les pain points documentés des EAR par l'automatisation ciblée" },
  { num: "4", title: "Garantir la conformité", desc: "Loi 09-08, CNDP et sécurité des données des adhérents FM6" },
  { num: "5", title: "Produire les premiers livrables", desc: "Cas d'usage priorisés, architecture cible, fiche de conformité" },
]

export function ContextSection() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
  }

  return (
    <section className="min-h-screen bg-[#FBFBFB] relative overflow-hidden flex flex-col">
      <div className="absolute inset-0 bg-animate-gradient opacity-[0.02]" />
      
      <motion.div 
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="container mx-auto px-6 py-12 flex-1 flex flex-col justify-center relative z-10"
      >
        {/* Header */}
        <div className="text-center mb-12">
          <motion.div variants={itemVariants} className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#151D53]/10 text-[#151D53] text-sm font-semibold mb-4">
            Introduction — Vision Stratégique
          </motion.div>
          <motion.h2 variants={itemVariants} className="text-4xl lg:text-5xl font-bold text-[#191919] mb-3">
            Contexte &amp; Enjeux
          </motion.h2>
          <motion.p variants={itemVariants} className="text-xl text-[#191919]/70 max-w-2xl mx-auto">
            Une formation ancrée dans la réalité opérationnelle de la FM6
          </motion.p>
        </div>

        {/* Context Pillars */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-12">
          {pillars.map((p, i) => (
            <motion.div 
              variants={itemVariants} 
              key={i} 
              className="bg-white/80 backdrop-blur-md border border-[#191919]/5 rounded-2xl p-6 text-center shadow-sm hover:shadow-md transition-shadow cursor-default"
            >
              <p className="font-bold text-[#4353FF] mb-1 text-sm">{p.label}</p>
              <p className="text-[#191919]/60 text-xs">{p.sub}</p>
            </motion.div>
          ))}
        </div>

        {/* Objectifs pédagogiques */}
        <motion.div variants={itemVariants} className="bg-white/80 backdrop-blur-md border border-[#191919]/5 rounded-3xl p-8 shadow-sm">
          <h3 className="text-xl font-bold text-[#191919] mb-6 text-center">Objectifs pédagogiques de la journée</h3>
          <div className="space-y-4">
            {objectives.map((obj, index) => (
              <motion.div variants={itemVariants} key={index} className="flex items-start gap-4 p-4 bg-[#4353FF]/5 rounded-xl border border-[#4353FF]/10 transition-colors hover:bg-[#4353FF]/10">
                <div className="w-8 h-8 rounded-full gradient-mobiblanc flex items-center justify-center shrink-0 shadow-sm">
                  <span className="text-[#FBFBFB] font-bold text-sm">{obj.num}</span>
                </div>
                <div>
                  <p className="font-bold text-[#191919]">{obj.title}</p>
                  <p className="text-[#191919]/70 text-sm mt-0.5">{obj.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </motion.div>
    </section>
  )
}
