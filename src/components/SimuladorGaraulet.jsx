import React, { useState } from 'react';

/**
 * SimuladorGaraulet — Monitorização de Determinantes do Emagrecimento
 * Baseado em: Garaulet (2026)
 * Rotas: /gestao · /periodizacao
 *
 * Props:
 *   alunoId (string|null)
 *   onAcaoRequerida (function) — callback quando risco >= 80%
 */
const SimuladorGaraulet = ({ alunoId = null, onAcaoRequerida = null }) => {
  const [fase, setFase] = useState('p1');

  const dadosFase = {
    p1: {
      titulo: 'Período 1 (Semanas 0–6)',
      subtitulo: 'Lua de Mel Metabólica',
      taxa: 770,
      taxaMax: 800,
      determinante: 'Motivação Inicial & Status Metabólico',
      risco: 15,
      corRisco: 'bg-green-500',
      corTextoRisco: 'text-green-700',
      corBg: 'bg-green-50',
      corBorder: 'border-green-300',
      corText: 'text-green-800',
      corBtn: 'bg-green-600 hover:bg-green-700',
      corBar: 'bg-green-500',
      icone: '🌱',
      feedback:
        'Fase de Lua de Mel: Alta motivação (Dopamina/Novidade) e rápida depleção de glicogênio mascaram a adaptação fisiológica. O resultado inicial é encorajador, mas não reflete a resposta biológica sustentada.',
      acao: null,
    },
    p2: {
      titulo: 'Período 2 (Semanas 7–12)',
      subtitulo: 'Início da Resistência Biológica',
      taxa: 450,
      taxaMax: 800,
      determinante: 'Histórico de Vida com Obesidade (Memória Biológica)',
      risco: 50,
      corRisco: 'bg-yellow-400',
      corTextoRisco: 'text-yellow-700',
      corBg: 'bg-amber-50',
      corBorder: 'border-amber-300',
      corText: 'text-amber-800',
      corBtn: 'bg-amber-500 hover:bg-amber-600',
      corBar: 'bg-amber-400',
      icone: '⚠️',
      feedback:
        'O Início da Resistência: O tempo que o indivíduo passou obeso dita a rigidez da Matriz Extracelular e a eficiência mitocondrial. A biologia entra em conflito com a dieta. Monitoramento intensificado requerido.',
      acao: 'Intensificar acompanhamento e revisar periodização nutricional.',
    },
    p3: {
      titulo: 'Período 3 (Semanas 13–24)',
      subtitulo: 'Colapso Pré-Frontal',
      taxa: 198,
      taxaMax: 800,
      determinante: 'Comer Emocional & Fadiga Cognitiva',
      risco: 95,
      corRisco: 'bg-red-600',
      corTextoRisco: 'text-red-700',
      corBg: 'bg-red-50',
      corBorder: 'border-red-400',
      corText: 'text-red-800',
      corBtn: 'bg-red-600 hover:bg-red-700',
      corBar: 'bg-red-500',
      icone: '🚨',
      feedback:
        'Colapso Pré-Frontal: A perda de peso estagna. O vácuo de recompensa da balança ativa o sequestro mesolímbico. Ação Requerida: Transição imediata para metas de performance (Protocolo Clark/V40).',
      acao: 'AÇÃO URGENTE: Transição para Protocolo Clark/V40. Reorientar metas para performance.',
    },
  };

  const current = dadosFase[fase];

  React.useEffect(() => {
    if (current.risco >= 80 && onAcaoRequerida) {
      onAcaoRequerida({ fase, dados: current, alunoId });
    }
  }, [fase]);

  return (
    <div className="bg-white rounded-2xl shadow-lg p-6 space-y-6 font-sans">
      {/* Header */}
      <div className="border-b pb-4">
        <h2 className="text-xl font-bold text-gray-800">
          {current.icone} Simulador: Determinantes do Emagrecimento (Garaulet 2026)
        </h2>
        {alunoId && (
          <p className="text-xs text-gray-400 mt-1">Aluno ID: <span className="font-mono">{alunoId}</span></p>
        )}
      </div>

      {/* Seletor de Período */}
      <div>
        <p className="text-sm font-semibold text-gray-600 mb-2">Período de Acompanhamento:</p>
        <div className="flex flex-wrap gap-2">
          {Object.entries(dadosFase).map(([key, val]) => (
            <button
              key={key}
              onClick={() => setFase(key)}
              className={`px-4 py-2 rounded-lg text-sm font-medium text-white transition-all ${
                fase === key
                  ? val.corBtn + ' ring-2 ring-offset-2 ring-gray-300'
                  : 'bg-gray-300 hover:bg-gray-400 text-gray-700'
              }`}
            >
              {val.titulo}
            </button>
          ))}
        </div>
      </div>

      {/* Card principal */}
      <div className={`rounded-xl p-5 border ${current.corBg} ${current.corBorder} space-y-4`}>
        <div className="flex items-center justify-between">
          <div>
            <p className={`text-lg font-bold ${current.corText}`}>{current.titulo}</p>
            <p className="text-sm text-gray-500">{current.subtitulo}</p>
          </div>
          <div className="text-right">
            <p className="text-xs text-gray-500">Risco de Abandono</p>
            <p className={`text-2xl font-extrabold ${current.corTextoRisco}`}>{current.risco}%</p>
          </div>
        </div>

        {/* Barra de risco */}
        <div>
          <p className="text-xs text-gray-500 mb-1">Índice de Risco de Abandono:</p>
          <div className="w-full bg-gray-200 rounded-full h-3">
            <div
              className={`h-3 rounded-full transition-all duration-700 ${current.corBar}`}
              style={{ width: `${current.risco}%` }}
            />
          </div>
        </div>

        {/* Taxa de perda */}
        <div className="grid grid-cols-2 gap-4">
          <div className="bg-white rounded-lg p-3 border border-gray-100">
            <p className="text-xs text-gray-400">Taxa de Perda Média</p>
            <p className={`text-2xl font-extrabold ${current.corText}`}>
              {current.taxa} <span className="text-sm font-normal text-gray-400">g/mês</span>
            </p>
          </div>
          <div className="bg-white rounded-lg p-3 border border-gray-100">
            <p className="text-xs text-gray-400">Determinante Primário</p>
            <p className="text-xs font-semibold text-gray-700 mt-1">{current.determinante}</p>
          </div>
        </div>

        {/* Feedback clínico */}
        <div className="bg-white rounded-lg p-3 border border-gray-100">
          <p className="text-xs font-semibold text-gray-500 mb-1">📋 Feedback Clínico:</p>
          <p className="text-xs text-gray-700 leading-relaxed">{current.feedback}</p>
        </div>

        {/* Ação requerida */}
        {current.acao && (
          <div className={`rounded-lg p-3 border-2 ${current.corBorder} bg-white`}>
            <p className={`text-xs font-bold ${current.corTextoRisco}`}>⚡ Ação Requerida:</p>
            <p className="text-xs text-gray-700 mt-1">{current.acao}</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default SimuladorGaraulet;
