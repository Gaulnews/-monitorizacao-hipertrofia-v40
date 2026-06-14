import React, { useState } from 'react';

// ============================================================================
// SIMULADOR: MONITORIZAÇÃO DE DETERMINANTES DO EMAGRECIMENTO (GARAULET 2026)
// Implementação em Next.js / React
// ============================================================================

export default function SimuladorGaraulet() {
  const [fase, setFase] = useState('p1');

  const dadosFase = {
    p1: {
      titulo: 'Período 1 (Semanas 0-6)',
      taxa: 770,
      determinante: 'Motivação Inicial & Status Metabólico',
      risco: 15,
      corRisco: 'bg-green-500',
      feedback: 'Fase de Lua de Mel: Alta motivação (Dopamina/Novidade) e rápida depleção de glicogênio mascaram a adaptação fisiológica.'
    },
    p2: {
      titulo: 'Período 2 (Semanas 7-12)',
      taxa: 450,
      determinante: 'Histórico de Vida com Obesidade (Memória Biológica)',
      risco: 50,
      corRisco: 'bg-yellow-500',
      feedback: 'O Início da Resistência: O tempo que o indivíduo passou obeso dita a rigidez da Matriz Extracelular e a eficiência mitocondrial. A biologia entra em conflito com a dieta.'
    },
    p3: {
      titulo: 'Período 3 (Semanas 13-24)',
      taxa: 198,
      determinante: 'Comer Emocional & Fadiga Cognitiva',
      risco: 95,
      corRisco: 'bg-red-600',
      feedback: 'Colapso Pré-Frontal: A perda de peso estagna. O vácuo de recompensa da balança ativa o sequestro mesolímbico. Ação Requerida: Transição imediata para metas de performance (Protocolo Clark/V40).'
    }
  };

  const currentData = dadosFase[fase];

  return (
    <div className="p-6 bg-gray-900 text-white rounded-xl shadow-2xl max-w-4xl mx-auto font-sans border border-gray-700">
      <h2 className="text-2xl font-bold mb-6 text-indigo-400 border-b border-gray-700 pb-4">
        🔬 Simulador Longitudinal: Trajetória do Emagrecimento (Garaulet et al., 2026)
      </h2>

      {/* Seletores de Fase */}
      <div className="flex gap-4 mb-8">
        {Object.keys(dadosFase).map((key) => (
          <button
            key={key}
            onClick={() => setFase(key)}
            className={`px-4 py-2 rounded-lg font-semibold transition-all duration-300 ${
              fase === key 
                ? 'bg-indigo-600 text-white shadow-[0_0_15px_rgba(79,70,229,0.5)]' 
                : 'bg-gray-800 text-gray-400 hover:bg-gray-700'
            }`}
          >
            {dadosFase[key].titulo}
          </button>
        ))}
      </div>

      {/* Painel de Métricas */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className="bg-gray-800 p-5 rounded-lg border border-gray-700 flex flex-col items-center justify-center">
          <span className="text-gray-400 text-sm mb-2 text-center">Taxa de Perda Média</span>
          <span className="text-4xl font-black text-blue-400">{currentData.taxa} <span className="text-lg text-gray-500">g/sem</span></span>
        </div>
        
        <div className="bg-gray-800 p-5 rounded-lg border border-gray-700 flex flex-col items-center justify-center col-span-1 md:col-span-2">
          <span className="text-gray-400 text-sm mb-2 text-center">Determinante Dominante do Sucesso/Fracasso</span>
          <span className="text-xl font-bold text-center text-purple-400">{currentData.determinante}</span>
        </div>
      </div>

      {/* Barra de Risco */}
      <div className="mb-8">
        <div className="flex justify-between text-sm mb-2">
          <span className="text-gray-400">Risco de Colapso (Comer Emocional)</span>
          <span className="font-bold">{currentData.risco}%</span>
        </div>
        <div className="w-full bg-gray-700 rounded-full h-4 overflow-hidden">
          <div 
            className={`h-4 transition-all duration-1000 ease-out ${currentData.corRisco}`} 
            style={{ width: `${currentData.risco}%` }}
          ></div>
        </div>
      </div>

      {/* Feedback Clínico / Algoritmo V40 */}
      <div className="bg-gray-950 p-5 rounded-lg border-l-4 border-indigo-500">
        <h3 className="text-lg font-bold text-gray-300 mb-2">🧠 Análise do Motor V40:</h3>
        <p className="text-gray-400 leading-relaxed">
          {currentData.feedback}
        </p>
      </div>
    </div>
  );
}
