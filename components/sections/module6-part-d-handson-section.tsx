"use client"

import { motion } from "framer-motion"

import { FileSearch, ShieldAlert, Cpu, ArrowRight, CheckCircle2 } from "lucide-react"

export function Module6PartDHandsOnSection() {
  const steps = [
    {
      num: 1,
      title: "Analyse de l'Incident Brut",
      desc: "Identifier toutes les données sensibles (Loi 09-08) présentes dans les logs.",
      content: "Repérez les IPs, numéros de CIN, emails, et IDs adhérents dans le texte fourni.",
      icon: FileSearch
    },
    {
      num: 2,
      title: "Anonymisation (Data Masking)",
      desc: "Remplacer les PII par des tokens génériques avant tout envoi à l'IA.",
      content: "CIN 'AE12345' → [CIN_ADHERENT] | Email 'y.alaoui@...' → [EMAIL_UTILISATEUR].",
      icon: ShieldAlert
    },
    {
      num: 3,
      title: "Génération du Post-Mortem",
      desc: "Utiliser un outil IA pour rédiger le rapport final.",
      content: "Prompt : 'Agis comme expert réseau. Rédige un post-mortem professionnel (Cause, Impact, Résolution) basé sur ces logs anonymisés.'",
      icon: Cpu
    }
  ]

  const rawLog = `[ERROR] 2026-05-12 14:32:11 - SGA_DB_CONN_TIMEOUT
Source IP: 192.168.45.12 (User: Youssef Alaoui, CIN: AE98765)
Action: UPDATE adherent_profile SET status='validated' WHERE id=84732;
Trace: Connection refused to SGA Database. Retrying... Failed after 3 attempts.
Impact: L'adhérent a contacté le support (Ticket #5932).`

  const maskedLog = `[ERROR] [DATE] [TIME] - SGA_DB_CONN_TIMEOUT
Source IP: [IP_INTERNE] (User: [UTILISATEUR_MASQUE], CIN: [CIN_MASQUE])
Action: UPDATE adherent_profile SET status='validated' WHERE id=[ID_MASQUE];
Trace: Connection refused to SGA Database. Retrying... Failed after 3 attempts.
Impact: L'adhérent a contacté le support (Ticket [TICKET_ID]).`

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
        <div className="mb-12 text-center max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#00875A]/10 text-[#00875A] text-sm font-semibold mb-4">
            Module 6 — Part D (30 min) | Atelier Pratique
          </div>
          <h2 className="text-4xl font-bold text-[#191919] mb-4">
            Analyse d&apos;Incident & Synthèse Sécurisée
          </h2>
          <p className="text-xl text-[#191919]/70">
            Transformer un log brut contenant des données personnelles en un rapport exécutif propre, en utilisant l&apos;IA sans enfreindre la CNDP.
          </p>
        </div>

        {/* Workflow */}
        <div className="grid md:grid-cols-3 gap-6 mb-12 relative">
          <div className="hidden md:block absolute top-1/2 left-0 right-0 h-0.5 bg-gradient-to-r from-[#191919]/10 via-[#191919]/10 to-transparent -translate-y-1/2 z-0" />
          
          {steps.map((step, idx) => {
            const Icon = step.icon
            return (
              <div key={idx} className="bg-white/80 backdrop-blur-md rounded-2xl p-6 border border-[#191919]/5 shadow-sm relative z-10">
                <div className="w-12 h-12 bg-[#00875A]/10 rounded-full flex items-center justify-center mb-4 border-4 border-white shadow-sm mx-auto">
                  <Icon className="w-5 h-5 text-[#00875A]" />
                </div>
                <div className="text-center">
                  <span className="text-xs font-bold text-[#00875A] mb-1 block">ÉTAPE {step.num}</span>
                  <h3 className="font-bold text-[#191919] text-lg mb-2">{step.title}</h3>
                  <p className="text-sm text-[#191919]/60 mb-4">{step.desc}</p>
                  <div className="bg-[#FBFBFB] text-xs text-[#191919]/80 p-3 rounded-lg text-left border border-[#191919]/5">
                    {step.content}
                  </div>
                </div>
              </div>
            )
          })}
        </div>

        {/* Data Comparaison */}
        <div className="bg-[#191919] rounded-3xl p-8 shadow-xl max-w-5xl mx-auto w-full">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-white font-bold text-xl flex items-center gap-2">
              <ShieldAlert className="text-[#EF5A00]" />
              Exemple de Data Masking
            </h3>
            <span className="text-xs bg-white/10 text-white/60 px-3 py-1 rounded-full">Ne jamais envoyer le log brut !</span>
          </div>

          <div className="grid md:grid-cols-2 gap-6 items-center">
            {/* Raw Log */}
            <div>
              <div className="flex items-center gap-2 mb-2">
                <div className="w-2 h-2 rounded-full bg-[#EF5A00]" />
                <span className="text-white/80 text-sm font-medium">Log Brut (Interne uniquement)</span>
              </div>
              <pre className="bg-black/50 p-4 rounded-xl text-[#EF5A00]/90 text-xs font-mono whitespace-pre-wrap border border-[#EF5A00]/20">
                {rawLog}
              </pre>
            </div>

            {/* Masked Log */}
            <div>
              <div className="flex items-center gap-2 mb-2">
                <div className="w-2 h-2 rounded-full bg-[#00875A]" />
                <span className="text-white/80 text-sm font-medium">Log Anonymisé (Prêt pour Gemini/Claude)</span>
              </div>
              <pre className="bg-black/50 p-4 rounded-xl text-[#00875A]/90 text-xs font-mono whitespace-pre-wrap border border-[#00875A]/20">
                {maskedLog}
              </pre>
            </div>
          </div>
          
          <div className="mt-8 flex items-center gap-4 bg-white/5 p-4 rounded-xl border border-white/10">
            <CheckCircle2 className="w-6 h-6 text-[#00875A] shrink-0" />
            <p className="text-white/80 text-sm">
              <strong className="text-white">Résultat attendu :</strong> Un email de post-mortem technique professionnel, clair pour le management, généré en quelques secondes par l&apos;IA, sans aucune violation de la loi CNDP.
            </p>
          </div>
        </div>

      </motion.div>
    </section>
  )
}
