"use client"

import { useState, useEffect, useCallback } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { HeroSection } from "@/components/sections/hero-section"
import { ContextSection } from "@/components/sections/context-section"
import { ProgrammeOverviewSection } from "@/components/sections/programme-overview-section"
import { QuizSection } from "@/components/sections/quiz-section"
import { Module1Section } from "@/components/sections/module1-section"
import { Module1DetailSection } from "@/components/sections/module1-detail-section"
import { Module2CndpSection } from "@/components/sections/module2-cndp-section"
import { Module2CndpDetailSection } from "@/components/sections/module2-cndp-detail-section"
import { Module3ArchiSection } from "@/components/sections/module3-archi-section"
import { Module3ArchiDetailSection } from "@/components/sections/module3-archi-detail-section"
import { Module4NlpSection } from "@/components/sections/module4-nlp-section"
import { Module4NlpDetailSection } from "@/components/sections/module4-nlp-detail-section"
import { Module4NlpDarijaSection } from "@/components/sections/module4-nlp-darija-section"
import { Module5RagSection } from "@/components/sections/module5-rag-section"
import { Module5RagDetailSection } from "@/components/sections/module5-rag-detail-section"
import { Module6IaDevSection } from "@/components/sections/module6-ia-dev-section"
import { Module6IaDevDetailSection } from "@/components/sections/module6-ia-dev-detail-section"
import { Module6PartBToolsSection } from "@/components/sections/module6-part-b-tools-section"
import { Module6PartCRisksSection } from "@/components/sections/module6-part-c-risks-section"
import { Module6PartDHandsOnSection } from "@/components/sections/module6-part-d-handson-section"
import { RoadmapSection } from "@/components/sections/roadmap-section"
import { BenefitsSection } from "@/components/sections/benefits-section"
import { ClotureSection } from "@/components/sections/cloture-section"

import { Module1QuizSection } from "@/components/sections/module1-quiz-section"
import { Module2QuizSection } from "@/components/sections/module2-quiz-section"
import { Module3QuizSection } from "@/components/sections/module3-quiz-section"
import { Module4QuizSection } from "@/components/sections/module4-quiz-section"
import { Module5QuizSection } from "@/components/sections/module5-quiz-section"
import { Module6QuizSection } from "@/components/sections/module6-quiz-section"
import { ChevronLeft, ChevronRight, Play, Pause, Circle } from "lucide-react"


const slides = [
  { id: "accueil",      component: HeroSection,               label: "Accueil" },
  { id: "contexte",     component: ContextSection,            label: "Contexte & Enjeux" },
  { id: "programme",    component: ProgrammeOverviewSection,  label: "Programme" },
  { id: "quiz", component: QuizSection, label: "Quiz d'Ouverture" },
  { id: "m1-apercu",   component: Module1Section,            label: "M1 — Fondamentaux (aperçu)" },
  { id: "m1-detail",   component: Module1DetailSection,      label: "M1 — Fondamentaux (détail)" },
  { id: "m1-quiz",   component: Module1QuizSection,        label: "M1 — Validation des acquis" },
  { id: "m2-apercu",   component: Module2CndpSection,         label: "M2 — CNDP (aperçu)" },
  { id: "m2-detail",   component: Module2CndpDetailSection,  label: "M2 — CNDP (détail)" },
  { id: "m2-quiz",   component: Module2QuizSection,        label: "M2 — Validation des acquis" },
  { id: "m3-apercu",   component: Module3ArchiSection,            label: "M3 — Architecture (aperçu)" },
  { id: "m3-detail",   component: Module3ArchiDetailSection, label: "M3 — Architecture (détail)" },
  { id: "m3-quiz",   component: Module3QuizSection,        label: "M3 — Validation des acquis" },
  { id: "m4-apercu",   component: Module4NlpSection,         label: "M4 — Atelier NLP (aperçu)" },
  { id: "m4-detail",   component: Module4NlpDetailSection,   label: "M4 — Atelier NLP (détail)" },
  { id: "m4-darija",   component: Module4NlpDarijaSection,   label: "M4 — Défi Darija" },
  { id: "m4-quiz",   component: Module4QuizSection,        label: "M4 — Validation des acquis" },
  { id: "m5-apercu",   component: Module5RagSection,         label: "M5 — Atelier RAG (aperçu)" },
  { id: "m5-detail",   component: Module5RagDetailSection,   label: "M5 — Atelier RAG (détail)" },
  { id: "m5-quiz",   component: Module5QuizSection,        label: "M5 — Validation des acquis" },
  { id: "m6-apercu",   component: Module6IaDevSection,        label: "M6 — IA Dev (aperçu)" },
  { id: "m6-part-a",   component: Module6IaDevDetailSection, label: "M6 — IA Dev (Part A: Prompting)" },
  { id: "m6-part-b",   component: Module6PartBToolsSection,  label: "M6 — IA Dev (Part B: Outils)" },
  { id: "m6-part-c",   component: Module6PartCRisksSection,  label: "M6 — IA Dev (Part C: Risques)" },
  { id: "m6-part-d",   component: Module6PartDHandsOnSection, label: "M6 — IA Dev (Part D: Hands-on)" },
  { id: "m6-quiz",   component: Module6QuizSection,        label: "M6 — Validation des acquis" },
  { id: "roadmap",      component: RoadmapSection,            label: "Roadmap 90 jours" },
  { id: "benefices",    component: BenefitsSection,           label: "Bénéfices & Ressources" },
  { id: "cloture",      component: ClotureSection,            label: "Clôture & Attestation" },
]

const AUTO_PLAY_INTERVAL = 20000

export default function Home() {
  const [currentSlide, setCurrentSlide] = useState(0)
  const [isAutoPlay, setIsAutoPlay] = useState(false)

  const goToNext = useCallback(() => {
    setCurrentSlide((prev) => (prev + 1) % slides.length)
  }, [])

  const goToPrev = useCallback(() => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length)
  }, [])

  const goToSlide = useCallback((index: number) => {
    setCurrentSlide(index)
  }, [])

  useEffect(() => {
    if (!isAutoPlay) return
    const interval = setInterval(goToNext, AUTO_PLAY_INTERVAL)
    return () => clearInterval(interval)
  }, [isAutoPlay, goToNext])

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight" || e.key === " ") {
        e.preventDefault()
        goToNext()
      } else if (e.key === "ArrowLeft") {
        e.preventDefault()
        goToPrev()
      } else if (e.key === "p") {
        setIsAutoPlay((prev) => !prev)
      }
    }
    window.addEventListener("keydown", handleKeyDown)
    return () => window.removeEventListener("keydown", handleKeyDown)
  }, [goToNext, goToPrev])

  const CurrentComponent = slides[currentSlide].component

  return (
    <main className="h-screen w-screen overflow-auto relative bg-[#FBFBFB]">
      {/* Current Slide with Transitions */}
      <div className="min-h-screen min-w-[20rem] pb-16 relative">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentSlide}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.4, ease: "easeInOut" }}
            className="min-h-[calc(100vh-4rem)] min-w-[20rem]"
          >
            <CurrentComponent />
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Navigation Controls - Bottom */}
      <div className="fixed bottom-0 left-0 right-0 bg-[#FBFBFB]/95 backdrop-blur-sm border-t border-[#191919]/10 py-3 px-4 z-50 min-w-[320px]">
        <div className="flex items-center justify-between max-w-6xl mx-auto">
          {/* Left: Logo & Slide Info */}
          <div className="flex items-center gap-4">
            <span className="gradient-mobiblanc text-[#FBFBFB] px-3 py-1 pill text-xs font-semibold hidden sm:inline-block">
              FM6
            </span>
            <div className="flex items-center gap-1.5">
              <span className="text-2xl font-bold text-[#4353FF]">{currentSlide + 1}</span>
              <span className="text-base text-[#191919]/40">/</span>
              <span className="text-base text-[#191919]/40">{slides.length}</span>
            </div>
            <span className="text-xs text-[#191919]/50 hidden md:inline truncate max-w-[200px]">
              {slides[currentSlide].label}
            </span>
          </div>

          {/* Center: Slide Indicators */}
          <div className="flex items-center gap-1 overflow-x-auto max-w-[50vw]">
            {slides.map((slide, index) => (
              <button
                key={index}
                onClick={() => goToSlide(index)}
                className="p-1 focus:outline-none group shrink-0"
                aria-label={`Aller à ${slide.label}`}
                title={slide.label}
              >
                <Circle
                  className={`w-2 h-2 transition-all ${
                    index === currentSlide
                      ? "fill-[#4353FF] text-[#4353FF] scale-125"
                      : "fill-[#191919]/20 text-[#191919]/20 group-hover:fill-[#4353FF]/50"
                  }`}
                />
              </button>
            ))}
          </div>

          {/* Right: Controls */}
          <div className="flex items-center gap-2">
            <button
              onClick={() => setIsAutoPlay(!isAutoPlay)}
              className="h-9 w-9 flex items-center justify-center rounded-full text-[#191919] hover:bg-[#191919]/10 transition-colors"
              title={isAutoPlay ? "Pause (P)" : "Lecture auto (P)"}
            >
              {isAutoPlay ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
            </button>
            <button
              onClick={goToPrev}
              className="h-9 w-9 flex items-center justify-center rounded-full text-[#191919] hover:bg-[#191919]/10 transition-colors"
              title="Précédent (←)"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              onClick={goToNext}
              className="h-9 w-9 flex items-center justify-center rounded-full text-[#191919] hover:bg-[#191919]/10 transition-colors"
              title="Suivant (→ / Espace)"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>

      {/* Progress Bar */}
      {isAutoPlay && (
        <div className="fixed bottom-[56px] left-0 right-0 h-1 bg-[#191919]/10 z-50 min-w-[320px]">
          <div
            className="h-full gradient-mobiblanc"
            style={{
              animation: `progress ${AUTO_PLAY_INTERVAL}ms linear`,
              animationIterationCount: "infinite",
            }}
          />
        </div>
      )}

      <style jsx>{`
        @keyframes progress {
          from {
            width: 0%;
          }
          to {
            width: 100%;
          }
        }
      `}</style>
    </main>
  )
}
