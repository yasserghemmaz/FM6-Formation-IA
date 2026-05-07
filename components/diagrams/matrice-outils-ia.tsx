"use client"

export function MatriceOutilsIA() {
  const tools = [
    { name: "Claude API", ease: 9, power: 9, cost: 7, context: 10, learning: 8 },
    { name: "GPT-4", ease: 8, power: 10, cost: 6, context: 8, learning: 9 },
    { name: "Open Source", ease: 5, power: 7, cost: 10, context: 7, learning: 5 },
    { name: "NotebookLM", ease: 10, power: 6, cost: 8, context: 9, learning: 10 },
    { name: "LangChain", ease: 6, power: 8, cost: 10, context: 8, learning: 6 },
  ]

  const getColor = (value: number) => {
    if (value >= 9) return "#06D6A0"
    if (value >= 7) return "#00B4D8"
    if (value >= 5) return "#FFB703"
    return "#FF6B35"
  }

  return (
    <div className="w-full h-full flex flex-col items-center justify-center p-8 bg-gradient-to-br from-[#4353FF]/5 to-transparent rounded-2xl overflow-x-auto">
      <h3 className="text-2xl font-bold text-[#191919] mb-8">Comparaison des Outils IA</h3>
      
      <svg viewBox="0 0 1000 450" className="w-full min-w-max" preserveAspectRatio="xMidYMid meet">
        {/* Legend */}
        <text x="50" y="30" fontSize="12" fontWeight="bold" fill="#191919">
          Critères : Facilité · Puissance · Coût · Context · Apprentissage
        </text>

        {/* Headers */}
        <rect x="50" y="60" width="150" height="40" fill="#191919" rx="4" />
        <text x="125" y="85" fontSize="12" fontWeight="bold" textAnchor="middle" fill="white">
          Outil
        </text>

        {["Facilité", "Puissance", "Coût", "Context", "Apprentissage"].map((header, i) => (
          <g key={i}>
            <rect x={220 + i * 140} y="60" width="130" height="40" fill="#4353FF" rx="4" />
            <text x={285 + i * 140} y="85" fontSize="11" fontWeight="bold" textAnchor="middle" fill="white">
              {header}
            </text>
          </g>
        ))}

        {/* Rows */}
        {tools.map((tool, rowIdx) => (
          <g key={rowIdx}>
            {/* Tool name */}
            <rect x="50" y={120 + rowIdx * 60} width="150" height="50" fill="#F0F0F0" stroke="#191919" strokeWidth="1" rx="4" />
            <text x="125" y={150 + rowIdx * 60} fontSize="11" fontWeight="bold" textAnchor="middle" fill="#191919">
              {tool.name}
            </text>

            {/* Scores */}
            {[
              { value: tool.ease, key: "ease" },
              { value: tool.power, key: "power" },
              { value: tool.cost, key: "cost" },
              { value: tool.context, key: "context" },
              { value: tool.learning, key: "learning" },
            ].map((score, colIdx) => (
              <g key={colIdx}>
                <rect
                  x={220 + colIdx * 140}
                  y={120 + rowIdx * 60}
                  width="130"
                  height="50"
                  fill={getColor(score.value)}
                  stroke="#191919"
                  strokeWidth="1"
                  rx="4"
                />
                <text
                  x={285 + colIdx * 140}
                  y={150 + rowIdx * 60}
                  fontSize="14"
                  fontWeight="bold"
                  textAnchor="middle"
                  fill="white"
                >
                  {score.value}/10
                </text>
              </g>
            ))}
          </g>
        ))}

        {/* Scale */}
        <text x="50" y="430" fontSize="10" fill="#191919/70">
          Échelle: 10 = Excellent · 1 = Faible
        </text>
      </svg>
    </div>
  )
}
