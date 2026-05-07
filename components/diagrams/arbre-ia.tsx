"use client"

export function ArbreIA() {
  return (
    <div className="w-full h-full flex items-center justify-center p-8 bg-[#FBFBFB] rounded-2xl">
      <svg viewBox="0 0 800 500" className="w-full max-w-2xl" preserveAspectRatio="xMidYMid meet">
        {/* Root Node */}
        <circle cx="400" cy="80" r="40" fill="#4353FF" />
        <text x="400" y="86" fontSize="18" fontWeight="bold" textAnchor="middle" fill="white">
          IA
        </text>

        {/* Level 1 lines */}
        <line x1="400" y1="120" x2="200" y2="200" stroke="#191919" strokeWidth="2" />
        <line x1="400" y1="120" x2="350" y2="200" stroke="#191919" strokeWidth="2" />
        <line x1="400" y1="120" x2="480" y2="200" stroke="#191919" strokeWidth="2" />
        <line x1="400" y1="120" x2="650" y2="200" stroke="#191919" strokeWidth="2" strokeDasharray="5,5" />

        {/* Branch 1: Narrow AI */}
        <circle cx="200" cy="240" r="35" fill="#FF9F1C" />
        <text x="200" y="245" fontSize="11" fontWeight="bold" textAnchor="middle" fill="white">Narrow AI</text>
        <text x="200" y="295" fontSize="11" textAnchor="middle" fill="#191919">Tâche spécifique</text>

        <line x1="200" y1="275" x2="160" y2="330" stroke="#191919" strokeWidth="1" />
        <circle cx="160" cy="360" r="28" fill="#FFBF69" />
        <text x="160" y="364" fontSize="10" fontWeight="bold" textAnchor="middle" fill="white">Supervisé</text>

        <line x1="200" y1="275" x2="240" y2="330" stroke="#191919" strokeWidth="1" />
        <circle cx="240" cy="360" r="28" fill="#FFBF69" />
        <text x="240" y="364" fontSize="10" fontWeight="bold" textAnchor="middle" fill="white">Non-Sup.</text>

        {/* Branch 2: ML */}
        <circle cx="350" cy="240" r="35" fill="#00B4D8" />
        <text x="350" y="245" fontSize="14" fontWeight="bold" textAnchor="middle" fill="white">ML</text>
        <text x="350" y="295" fontSize="11" textAnchor="middle" fill="#191919">Apprentissage stats</text>

        <line x1="350" y1="275" x2="310" y2="330" stroke="#191919" strokeWidth="1" />
        <circle cx="310" cy="360" r="28" fill="#0096C7" />
        <text x="310" y="364" fontSize="10" fontWeight="bold" textAnchor="middle" fill="white">Tree</text>

        <line x1="350" y1="275" x2="390" y2="330" stroke="#191919" strokeWidth="1" />
        <circle cx="390" cy="360" r="28" fill="#0096C7" />
        <text x="390" y="364" fontSize="10" fontWeight="bold" textAnchor="middle" fill="white">Neural Net</text>

        {/* Branch 3: DL */}
        <circle cx="480" cy="240" r="35" fill="#06D6A0" />
        <text x="480" y="245" fontSize="12" fontWeight="bold" textAnchor="middle" fill="white">Deep L.</text>
        <text x="480" y="295" fontSize="11" textAnchor="middle" fill="#191919">Réseaux profonds</text>

        <line x1="480" y1="275" x2="440" y2="330" stroke="#191919" strokeWidth="1" />
        <circle cx="440" cy="360" r="28" fill="#05B892" />
        <text x="440" y="364" fontSize="10" fontWeight="bold" textAnchor="middle" fill="white">CNN</text>

        <line x1="480" y1="275" x2="520" y2="330" stroke="#191919" strokeWidth="1" />
        <circle cx="520" cy="360" r="28" fill="#05B892" />
        <text x="520" y="364" fontSize="10" fontWeight="bold" textAnchor="middle" fill="white">RNN</text>

        {/* Branch 4: GenAI */}
        <circle cx="650" cy="240" r="40" fill="#8338EC" />
        <text x="650" y="245" fontSize="14" fontWeight="bold" textAnchor="middle" fill="white">GenAI</text>
        <text x="650" y="295" fontSize="11" textAnchor="middle" fill="#191919">Génération contenu</text>

        <line x1="650" y1="280" x2="600" y2="330" stroke="#191919" strokeWidth="1" strokeDasharray="3,3" />
        <circle cx="600" cy="360" r="30" fill="#7209B7" />
        <text x="600" y="365" fontSize="11" fontWeight="bold" textAnchor="middle" fill="white">LLM</text>

        <line x1="650" y1="280" x2="700" y2="330" stroke="#191919" strokeWidth="1" strokeDasharray="3,3" />
        <circle cx="700" cy="360" r="30" fill="#7209B7" />
        <text x="700" y="365" fontSize="11" fontWeight="bold" textAnchor="middle" fill="white">Vision</text>

        {/* Legend */}
        <text x="50" y="470" fontSize="12" fontWeight="bold" fill="#191919">
          ● ML: Machine Learning | DL: Deep Learning | GenAI: IA Générative
        </text>
      </svg>
    </div>
  )
}
