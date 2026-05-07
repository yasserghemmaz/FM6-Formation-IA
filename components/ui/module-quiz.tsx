"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { CheckCircle2, XCircle, ChevronRight, Brain } from "lucide-react"

export type Question = {
  question: string
  options: string[]
  answer: number // index
  explanation: string
}

interface ModuleQuizProps {
  moduleNumber: number
  title: string
  questions: Question[]
}

export function ModuleQuiz({ moduleNumber, title, questions }: ModuleQuizProps) {
  const [currentQ, setCurrentQ] = useState(0)
  const [selectedOpt, setSelectedOpt] = useState<number | null>(null)
  const [showExplanation, setShowExplanation] = useState(false)

  const handleSelect = (idx: number) => {
    if (showExplanation) return // locked
    setSelectedOpt(idx)
    setShowExplanation(true)
  }

  const handleNext = () => {
    if (currentQ < questions.length - 1) {
      setCurrentQ((prev) => prev + 1)
      setSelectedOpt(null)
      setShowExplanation(false)
    }
  }

  const handleReset = () => {
    setCurrentQ(0)
    setSelectedOpt(null)
    setShowExplanation(false)
  }

  const isCompleted = currentQ === questions.length - 1 && showExplanation
  const currentQuestion = questions[currentQ]

  return (
    <section className="min-h-screen bg-[#FBFBFB] relative overflow-hidden flex flex-col">
      <div className="absolute inset-0 bg-animate-gradient opacity-[0.02]" />
      
      <motion.div 
        initial={{ opacity: 0, y: 20 }} 
        animate={{ opacity: 1, y: 0 }} 
        transition={{ duration: 0.5 }} 
        className="container mx-auto px-6 py-12 flex-1 flex flex-col justify-center relative z-10 max-w-4xl"
      >
        <div className="text-center mb-10">
          <span className="gradient-mobiblanc text-[#FBFBFB] px-4 py-1.5 pill text-sm font-semibold mb-4 inline-block">
            Validation — Module {moduleNumber}
          </span>
          <h2 className="text-4xl lg:text-5xl font-bold text-[#191919] mb-3">
            {title}
          </h2>
          <p className="text-xl text-[#191919]/70">
            Testez vos connaissances en 3 questions rapides
          </p>
        </div>

        <div className="bg-white/80 backdrop-blur-md border border-[#191919]/5 rounded-3xl p-8 md:p-10 shadow-sm relative overflow-hidden min-h-[400px] flex flex-col">
          <div className="flex justify-between items-center mb-8">
            <div className="flex items-center gap-2">
              <Brain className="w-5 h-5 text-[#4353FF]" />
              <span className="font-bold text-[#191919]">Question {currentQ + 1}/{questions.length}</span>
            </div>
            {/* Progress bar */}
            <div className="flex gap-1.5">
              {questions.map((_, i) => (
                <div key={i} className={`h-2 rounded-full transition-all duration-300 ${i === currentQ ? "w-8 bg-[#4353FF]" : i < currentQ ? "w-4 bg-[#4353FF]/30" : "w-4 bg-[#191919]/10"}`} />
              ))}
            </div>
          </div>

          <AnimatePresence mode="wait">
            <motion.div 
              key={currentQ}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.3 }}
              className="flex-1 flex flex-col"
            >
              <h3 className="text-2xl font-bold text-[#191919] mb-8 leading-relaxed">
                {currentQuestion.question}
              </h3>

              <div className="space-y-3 mb-8">
                {currentQuestion.options.map((opt, idx) => {
                  const isSelected = selectedOpt === idx
                  const isCorrect = idx === currentQuestion.answer
                  const isWrong = isSelected && !isCorrect
                  
                  let optStyle = "border-[#191919]/10 hover:border-[#4353FF]/50 hover:bg-[#4353FF]/5 text-[#191919]/80 cursor-pointer"
                  
                  if (showExplanation) {
                    optStyle = "opacity-50 cursor-default border-[#191919]/10 bg-transparent"
                    if (isCorrect) optStyle = "border-[#06D6A0] bg-[#06D6A0]/10 text-[#191919] font-medium"
                    if (isWrong) optStyle = "border-[#EF5A00] bg-[#EF5A00]/10 text-[#191919]"
                  }

                  return (
                    <div 
                      key={idx} 
                      onClick={() => handleSelect(idx)}
                      className={`p-4 rounded-xl border transition-all duration-300 flex items-center justify-between group ${optStyle}`}
                    >
                      <span>{opt}</span>
                      {showExplanation && isCorrect && <CheckCircle2 className="w-5 h-5 text-[#06D6A0]" />}
                      {showExplanation && isWrong && <XCircle className="w-5 h-5 text-[#EF5A00]" />}
                    </div>
                  )
                })}
              </div>

              {showExplanation && (
                <motion.div 
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="bg-[#191919]/5 rounded-xl p-5 mt-auto"
                >
                  <p className="text-sm text-[#191919]/80 leading-relaxed font-medium">
                    <span className="text-[#4353FF] font-bold mr-2">Explication :</span>
                    {currentQuestion.explanation}
                  </p>
                </motion.div>
              )}
            </motion.div>
          </AnimatePresence>

          <div className="mt-8 pt-6 border-t border-[#191919]/5 flex justify-end">
            {showExplanation && !isCompleted && (
              <button 
                onClick={handleNext}
                className="flex items-center gap-2 bg-[#191919] text-white px-6 py-2.5 rounded-full font-medium hover:bg-[#4353FF] transition-colors"
              >
                Question suivante <ChevronRight className="w-4 h-4" />
              </button>
            )}
            {isCompleted && (
              <button 
                onClick={handleReset}
                className="flex items-center gap-2 text-[#4353FF] px-6 py-2.5 rounded-full font-medium hover:bg-[#4353FF]/10 transition-colors"
              >
                Recommencer le quiz
              </button>
            )}
          </div>
        </div>
      </motion.div>
    </section>
  )
}
