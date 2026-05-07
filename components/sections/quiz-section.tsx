"use client"

import { useState } from "react"
import { HelpCircle, CheckCircle2, XCircle, ArrowRight } from "lucide-react"

const questions = [
  {
    id: 1,
    question: "Laquelle de ces affirmations sur l'IA Générative est VRAIE ?",
    options: [
      "Elle comprend profondément le sens des mots qu'elle écrit.",
      "Elle se base uniquement sur des probabilités statistiques pour prédire le mot suivant.",
      "Elle recherche toujours la réponse exacte dans une base de données interne.",
    ],
    correctAnswer: 1,
    explanation: "Les LLM (Large Language Models) sont des moteurs statistiques. Ils ne \"comprennent\" pas le texte, ils prédisent la suite logique la plus probable."
  },
  {
    id: 2,
    question: "Quelle est la principale exigence de la Loi 09-08 (CNDP) concernant les données traitées par l'IA ?",
    options: [
      "Toutes les données doivent être stockées dans le Cloud public.",
      "Le traitement doit avoir une finalité explicite et proportionnée, avec le consentement de l'adhérent.",
      "L'IA est interdite pour le traitement des données de santé au Maroc.",
    ],
    correctAnswer: 1,
    explanation: "La CNDP exige un consentement libre, spécifique et informé, et que les données ne soient pas utilisées pour une autre finalité que celle déclarée."
  },
  {
    id: 3,
    question: "Dans le contexte du Support DSI, qu'est-ce qu'un RAG (Retrieval-Augmented Generation) ?",
    options: [
      "Une technique pour empêcher l'IA d'avoir des hallucinations en lui fournissant les documents FM6 à lire avant de répondre.",
      "Un algorithme de chiffrement des mots de passe.",
      "Un modèle d'IA générative entraîné exclusivement en Darija.",
    ],
    correctAnswer: 0,
    explanation: "Le RAG permet de donner le contexte de vos propres documents à l'IA avant qu'elle ne génère sa réponse, garantissant ainsi la source et limitant les erreurs."
  }
]

export function QuizSection() {
  const [currentQuestion, setCurrentQuestion] = useState(0)
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null)
  const [showResult, setShowResult] = useState(false)
  const [score, setScore] = useState(0)

  const handleSelect = (index: number) => {
    if (showResult) return
    setSelectedAnswer(index)
  }

  const handleValidate = () => {
    if (selectedAnswer === null) return
    setShowResult(true)
    if (selectedAnswer === questions[currentQuestion].correctAnswer) {
      setScore(score + 1)
    }
  }

  const handleNext = () => {
    setSelectedAnswer(null)
    setShowResult(false)
    if (currentQuestion < questions.length) {
      setCurrentQuestion(currentQuestion + 1)
    }
  }

  const isFinished = currentQuestion === questions.length

  return (
    <section className="min-h-screen bg-[#FBFBFB] relative overflow-hidden flex flex-col">
      <div className="absolute inset-0 bg-gradient-to-b from-[#4353FF]/5 to-transparent" />
      
      <div className="flex-1 container mx-auto px-6 py-12 flex flex-col justify-center relative z-10 max-w-4xl">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#4353FF]/10 text-[#4353FF] text-sm font-semibold mb-4">
            Ouverture — 10 min — 09h00 à 09h10
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-[#191919] mb-4">
            Quiz de Positionnement
          </h2>
          <p className="text-xl text-[#191919]/70">
            Évaluons ensemble vos acquis avant de démarrer la journée.
          </p>
        </div>

        {/* Quiz Area */}
        <div className="bg-white rounded-3xl p-8 shadow-xl border border-[#191919]/10">
          {!isFinished ? (
            <div>
              <div className="flex justify-between items-center mb-6">
                <span className="text-[#4353FF] font-bold text-sm tracking-wider uppercase">
                  Question {currentQuestion + 1} / {questions.length}
                </span>
                <div className="flex gap-1">
                  {questions.map((_, idx) => (
                    <div 
                      key={idx} 
                      className={`h-2 w-8 rounded-full ${idx <= currentQuestion ? 'bg-[#4353FF]' : 'bg-[#191919]/10'}`} 
                    />
                  ))}
                </div>
              </div>

              <h3 className="text-2xl font-bold text-[#191919] mb-8">
                {questions[currentQuestion].question}
              </h3>

              <div className="space-y-4 mb-8">
                {questions[currentQuestion].options.map((option, idx) => {
                  const isSelected = selectedAnswer === idx
                  const isCorrect = idx === questions[currentQuestion].correctAnswer
                  
                  let stateClass = "border-[#191919]/20 hover:border-[#4353FF] hover:bg-[#4353FF]/5 text-[#191919]/80"
                  if (showResult) {
                    if (isCorrect) stateClass = "border-[#00875A] bg-[#00875A]/10 text-[#00875A]"
                    else if (isSelected) stateClass = "border-[#EF5A00] bg-[#EF5A00]/10 text-[#EF5A00]"
                    else stateClass = "border-[#191919]/10 text-[#191919]/40 opacity-50"
                  } else if (isSelected) {
                    stateClass = "border-[#4353FF] bg-[#4353FF]/10 text-[#4353FF]"
                  }

                  return (
                    <button
                      key={idx}
                      onClick={() => handleSelect(idx)}
                      disabled={showResult}
                      className={`w-full text-left p-5 rounded-2xl border-2 transition-all font-medium ${stateClass} flex justify-between items-center`}
                    >
                      <span>{option}</span>
                      {showResult && isCorrect && <CheckCircle2 className="w-6 h-6 text-[#00875A]" />}
                      {showResult && isSelected && !isCorrect && <XCircle className="w-6 h-6 text-[#EF5A00]" />}
                    </button>
                  )
                })}
              </div>

              {showResult && (
                <div className="p-5 bg-blue-50 border border-blue-200 rounded-xl mb-8 flex gap-4 items-start">
                  <HelpCircle className="w-6 h-6 text-[#4353FF] shrink-0 mt-0.5" />
                  <p className="text-[#191919]/80 text-sm leading-relaxed">
                    <strong>Explication : </strong>
                    {questions[currentQuestion].explanation}
                  </p>
                </div>
              )}

              <div className="flex justify-end">
                {!showResult ? (
                  <button
                    onClick={handleValidate}
                    disabled={selectedAnswer === null}
                    className="bg-[#191919] hover:bg-[#191919]/80 text-white font-bold py-3 px-8 rounded-xl disabled:opacity-50 transition-colors"
                  >
                    Valider
                  </button>
                ) : (
                  <button
                    onClick={handleNext}
                    className="bg-[#4353FF] hover:bg-[#4353FF]/90 text-white font-bold py-3 px-8 rounded-xl flex items-center gap-2 transition-colors"
                  >
                    {currentQuestion === questions.length - 1 ? "Terminer" : "Question suivante"}
                    <ArrowRight className="w-5 h-5" />
                  </button>
                )}
              </div>
            </div>
          ) : (
            <div className="text-center py-12">
              <div className="w-24 h-24 bg-[#00875A]/10 rounded-full flex items-center justify-center mx-auto mb-6">
                <CheckCircle2 className="w-12 h-12 text-[#00875A]" />
              </div>
              <h3 className="text-3xl font-bold text-[#191919] mb-4">Quiz Terminé !</h3>
              <p className="text-xl text-[#191919]/70 mb-8">
                Vous avez obtenu <span className="font-bold text-[#4353FF] text-2xl">{score}</span> / {questions.length}.
              </p>
              <button
                onClick={() => {
                  setCurrentQuestion(0)
                  setScore(0)
                  setShowResult(false)
                  setSelectedAnswer(null)
                }}
                className="bg-[#191919] text-white px-6 py-3 rounded-xl font-bold hover:bg-[#191919]/80 transition-colors"
              >
                Recommencer le quiz
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  )
}
