"use client"

import { Brain, Shield, Cpu, MessageSquare, BookOpen, Code, Coffee, Utensils, Award, ClipboardCheck, FolderOpen } from "lucide-react"
import { motion } from "framer-motion"

const timeline = [
  { time: "09h00-09h10", title: "Quiz de Positionnement", duration: "10min", badge: "Évaluation Initiale", isModule: false, icon: Brain },
  { time: "09h10-09h30", module: "Module 1", title: "Fondamentaux & État de l'Art", duration: "20min", badge: "Théorie + Concepts clés", isModule: true },
  { time: "09h30-10h10", module: "Module 2", title: "CNDP, Gouvernance & Confiance", duration: "40min", badge: "Conformité", isModule: true },
  { time: "10h10-10h25", title: "Pause café", duration: "15min", isBreak: true, icon: Coffee },
  { time: "10h25-11h25", module: "Module 3", title: "Architecture d'Intégration SI", duration: "1h", badge: "Architecture", isModule: true },
  { time: "11h25-12h40", module: "Module 4", title: "Atelier A : NLP Classification", duration: "1h15", badge: "Co-conception", isModule: true },
  { time: "12h40-13h40", title: "Pause déjeuner", duration: "1h", isBreak: true, icon: Utensils },
  { time: "13h40-14h55", module: "Module 5", title: "Atelier B : RAG Connaissance", duration: "1h15", badge: "Co-conception + Démo", isModule: true },
  { time: "14h55-15h10", title: "Pause café", duration: "15min", isBreak: true, icon: Coffee },
  { time: "15h10-16h40", module: "Module 6", title: "L'IA au Quotidien pour la DSI", duration: "1h30", badge: "Outils + Risques + Hands-on", isModule: true },
  { time: "16h50-17h05", title: "Clôture & Remise des attestations", duration: "15min", isBreak: true, icon: Award },
]

const moduleIcons = [Brain, Shield, Cpu, MessageSquare, BookOpen, Code]

const pedagogy = [
  { icon: MessageSquare, label: "Exposés interactifs" },
  { icon: Brain, label: "Démonstrations live" },
  { icon: Code, label: "Ateliers collaboratifs" },
]

const evaluation = [
  "Quiz de positionnement en ouverture",
  "QCM fin de module",
  "Évaluation à chaud",
]

const suivi = "Espace partagé 30 jours post-formation pour questions et ressources"

export function ProgrammeOverviewSection() {
  return (
    <section className="min-h-screen bg-[#FBFBFB] relative overflow-hidden flex flex-col">
      <div className="absolute inset-0 bg-animate-gradient opacity-[0.02]" />
      
      <div className="relative z-10 container mx-auto px-6 py-12 flex-1 flex flex-col justify-center">
        {/* Header */}
        <div className="text-center mb-10">
          <motion.h2 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl lg:text-5xl font-bold text-[#191919] mb-3"
          >
            Programme de la Journée
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="text-xl text-[#191919]/70 max-w-2xl mx-auto"
          >
            Du &quot;Pourquoi&quot; au &quot;Comment&quot; déployer — une progression pédagogique en 6 modules
          </motion.p>
        </div>

        {/* Timeline */}
        <div className="max-w-4xl mx-auto mb-12 w-full">
          <div className="space-y-2">
            {timeline.map((item, index) => {
              const moduleIndex = timeline.filter((t, i) => i < index && t.isModule).length
              const ModuleIcon = item.isModule ? moduleIcons[moduleIndex] : item.icon
              
              return (
                <motion.div 
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.1 + index * 0.05 }}
                  className={`flex items-center gap-4 p-3 rounded-2xl transition-all hover:translate-x-1 cursor-default group ${
                    item.isBreak 
                      ? 'bg-[#191919]/5 border border-[#191919]/10' 
                      : 'bg-white border border-[#191919]/5 shadow-sm hover:shadow-md'
                  }`}
                >
                  <div className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 transition-transform group-hover:scale-110 ${
                    item.isBreak 
                      ? 'bg-[#EF5A00]/10' 
                      : 'gradient-mobiblanc'
                  }`}>
                    {ModuleIcon && <ModuleIcon className={`w-5 h-5 ${item.isBreak ? 'text-[#EF5A00]' : 'text-white'}`} />}
                  </div>
                  
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="font-mono text-xs font-bold text-[#4353FF]">{item.time}</span>
                      {item.module && (
                        <span className="text-xs bg-[#4353FF]/10 text-[#4353FF] px-2 py-0.5 rounded-full font-bold">
                          {item.module}
                        </span>
                      )}
                      {item.badge && (
                        <span className="text-xs border border-[#191919]/10 text-[#191919]/40 px-2 py-0.5 rounded-full hidden sm:inline-block">
                          {item.badge}
                        </span>
                      )}
                    </div>
                    <p className={`font-bold text-sm ${item.isBreak ? 'text-[#191919]/50' : 'text-[#191919]'}`}>
                      {item.title}
                    </p>
                  </div>
                  
                  {item.duration && (
                    <span className="text-xs font-bold text-[#191919]/30 shrink-0 bg-[#191919]/5 px-2 py-1 rounded-lg">
                      {item.duration}
                    </span>
                  )}
                </motion.div>
              )
            })}
          </div>
        </div>

        {/* Bottom 3 columns */}
        <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto w-full">
          {[
            { 
              icon: ClipboardCheck, 
              title: "Évaluation", 
              items: evaluation,
              color: "text-[#00C7C7]"
            },
            { 
              icon: MessageSquare, 
              title: "Pédagogie", 
              items: pedagogy.map(p => p.label),
              color: "text-[#4353FF]"
            },
            { 
              icon: FolderOpen, 
              title: "Suivi", 
              text: suivi,
              color: "text-[#EF5A00]"
            }
          ].map((col, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8 + i * 0.1 }}
              className="bg-white border border-[#191919]/5 rounded-3xl p-6 shadow-sm hover:shadow-md transition-shadow"
            >
              <h4 className="font-bold text-[#191919] mb-4 flex items-center gap-2">
                <col.icon className={`w-5 h-5 ${col.color}`} />
                {col.title}
              </h4>
              {col.items ? (
                <div className="space-y-2">
                  {col.items.map((item, idx) => (
                    <div key={idx} className="flex items-start gap-2 text-sm text-[#191919]/70">
                      <div className={`w-1.5 h-1.5 rounded-full mt-1.5 shrink-0 ${col.color.replace('text-', 'bg-')}`} />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-sm text-[#191919]/70 leading-relaxed">{col.text}</p>
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
