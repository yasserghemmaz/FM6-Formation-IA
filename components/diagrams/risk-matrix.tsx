"use client"

export function RiskMatrix() {
  const risks = [
    { label: "Hallucinations", impact: 4, probability: 4, color: "#FF6B35" },
    { label: "Data Leakage", impact: 5, probability: 3, color: "#8338EC" },
    { label: "Bias", impact: 4, probability: 3, color: "#FFB703" },
    { label: "Cost Control", impact: 2, probability: 4, color: "#00B4D8" },
    { label: "Latency", impact: 3, probability: 2, color: "#06D6A0" },
    { label: "Compliance", impact: 5, probability: 2, color: "#4353FF" },
  ]

  return (
    <div className="w-full h-full flex items-center justify-center p-8 bg-gradient-to-br from-[#FF6B35]/5 to-transparent rounded-2xl">
      <svg viewBox="0 0 900 600" className="w-full max-w-3xl" preserveAspectRatio="xMidYMid meet">
        {/* Title */}
        <text x="450" y="35" fontSize="24" fontWeight="bold" textAnchor="middle" fill="#191919">
          Matrice des Risques IA
        </text>

        {/* Grid Background */}
        {/* Red zone (High Risk) */}
        <rect x="550" y="150" width="250" height="250" fill="#FF6B35" opacity="0.1" />
        <text x="700" y="180" fontSize="10" fontWeight="bold" fill="#FF6B35" opacity="0.7">
          HAUT RISQUE
        </text>

        {/* Orange zone (Medium Risk) */}
        <rect x="350" y="150" width="200" height="250" fill="#FFB703" opacity="0.1" />
        <rect x="550" y="400" width="250" height="100" fill="#FFB703" opacity="0.1" />
        <text x="420" y="280" fontSize="10" fontWeight="bold" fill="#FFB703" opacity="0.7">
          MOYEN
        </text>

        {/* Green zone (Low Risk) */}
        <rect x="50" y="150" width="300" height="350" fill="#06D6A0" opacity="0.1" />
        <rect x="350" y="400" width="200" height="100" fill="#06D6A0" opacity="0.1" />
        <text x="150" y="350" fontSize="10" fontWeight="bold" fill="#06D6A0" opacity="0.7">
          FAIBLE RISQUE
        </text>

        {/* Axes */}
        {/* X-axis */}
        <line x1="50" y1="500" x2="800" y2="500" stroke="#191919" strokeWidth="2" />
        <text x="450" y="560" fontSize="13" fontWeight="bold" textAnchor="middle" fill="#191919">
          Probabilité →
        </text>

        {/* X-axis labels */}
        {["Faible", "Modérée", "Élevée", "Très élevée"].map((label, i) => (
          <g key={i}>
            <line x1={100 + i * 175} y1="495" x2={100 + i * 175} y2="505" stroke="#191919" strokeWidth="1" />
            <text x={100 + i * 175} y="525" fontSize="10" textAnchor="middle" fill="#191919/70">
              {label}
            </text>
          </g>
        ))}

        {/* Y-axis */}
        <line x1="50" y1="150" x2="50" y2="500" stroke="#191919" strokeWidth="2" />
        <text x="15" y="330" fontSize="13" fontWeight="bold" textAnchor="middle" fill="#191919" transform="rotate(-90 15 330)">
          Impact →
        </text>

        {/* Y-axis labels */}
        {["Faible", "Modéré", "Élevé", "Critique"].map((label, i) => (
          <g key={i}>
            <line x1="45" y1={500 - i * 116.67} x2="55" y2={500 - i * 116.67} stroke="#191919" strokeWidth="1" />
            <text x="30" y={505 - i * 116.67} fontSize="10" textAnchor="end" fill="#191919/70">
              {label}
            </text>
          </g>
        ))}

        {/* Risk bubbles */}
        {risks.map((risk, i) => {
          const x = 50 + (risk.probability * 175)
          const y = 500 - (risk.impact * 116.67)
          return (
            <g key={i}>
              <circle cx={x} cy={y} r="30" fill={risk.color} opacity="0.8" stroke="#191919" strokeWidth="2" />
              <text x={x} y={y - 8} fontSize="10" fontWeight="bold" textAnchor="middle" fill="white">
                {risk.label.split(" ")[0]}
              </text>
              <text x={x} y={y + 8} fontSize="9" textAnchor="middle" fill="white">
                {risk.impact},{risk.probability}
              </text>
            </g>
          )
        })}

        {/* Legend */}
        <text x="50" y="580" fontSize="11" fontWeight="bold" fill="#191919">
          Format: Impact,Probabilité (échelle 1-5)
        </text>
      </svg>
    </div>
  )
}
