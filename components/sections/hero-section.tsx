"use client"

import { Clock, Users, MapPin } from "lucide-react"
import { motion } from "framer-motion"

export function HeroSection() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.3,
      },
    },
  }

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: { y: 0, opacity: 1, transition: { duration: 0.6, ease: "easeOut" } },
  }

  return (
    <section className="min-h-screen bg-[#FBFBFB] relative overflow-hidden">
      {/* Background patterns */}
      <div className="absolute inset-0 bg-animate-gradient opacity-[0.03]" />
      <div className="absolute top-0 left-0 right-0 h-1/2 bg-gradient-to-b from-[#4353FF]/10 to-transparent pointer-events-none" />
      
      <motion.div 
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="relative z-10 container mx-auto px-6 py-12 flex flex-col items-center justify-center min-h-screen"
      >
        {/* Top Badges */}
        <motion.div variants={itemVariants} className="flex flex-wrap gap-3 mb-12 justify-center">
          <span className="gradient-mobiblanc text-[#FBFBFB] px-6 py-2 pill text-sm font-semibold shadow-premium">
            Mobiblanc
          </span>
          <span className="bg-white/80 backdrop-blur-md border border-[#191919]/10 text-[#191919] px-6 py-2 pill text-sm font-medium shadow-sm">
            The Frontline Unit
          </span>
        </motion.div>

        {/* Main Title */}
        <div className="text-center mb-10">
          <motion.h1 variants={itemVariants} className="text-4xl sm:text-5xl lg:text-7xl font-bold text-[#191919] mb-6 leading-tight text-balance">
            <span className="text-gradient-mobiblanc">IA Opérationnelle</span>
            <br />
            & Architecture SI
          </motion.h1>
          
          <motion.p variants={itemVariants} className="text-lg sm:text-xl lg:text-2xl text-[#191919]/70 max-w-4xl mx-auto leading-relaxed text-pretty">
            L&apos;Intelligence Artificielle au service de l&apos;Excellence Opérationnelle : 
            <span className="text-[#4353FF] font-medium"> Stratégies d&apos;automatisation</span> pour le Pôle Adhérents & Réseau
          </motion.p>
        </div>

        {/* Central Box with gradient border */}
        <motion.div variants={itemVariants} className="relative rounded-2xl p-[2px] mb-10 max-w-3xl mx-auto gradient-mobiblanc shadow-premium">
          <div className="bg-white rounded-2xl p-6">
            <p className="text-[#191919] text-center text-lg font-medium">
              Formation pour la <span className="text-[#4353FF] font-bold">Fondation Mohammed VI</span> de Promotion des Œuvres Sociales de l&apos;Éducation-Formation
            </p>
          </div>
        </motion.div>

        {/* Info Row */}
        <motion.div variants={itemVariants} className="flex flex-wrap gap-6 justify-center">
          {[
            { icon: Clock, label: "Durée", value: "1 journée (8 heures)" },
            { icon: MapPin, label: "Format", value: "Présentiel" },
            { icon: Users, label: "Participants", value: "DSI FM6" }
          ].map((item, idx) => (
            <div key={idx} className="flex items-center gap-3 text-[#191919] bg-white p-4 rounded-2xl shadow-sm border border-[#191919]/5 hover:shadow-md transition-shadow cursor-default">
              <div className="w-10 h-10 rounded-full bg-[#4353FF]/10 flex items-center justify-center">
                <item.icon className="w-5 h-5 text-[#4353FF]" />
              </div>
              <div>
                <p className="text-xs text-[#191919]/50 font-bold uppercase tracking-wider">{item.label}</p>
                <p className="font-semibold text-sm">{item.value}</p>
              </div>
            </div>
          ))}
        </motion.div>
      </motion.div>
    </section>
  )
}
