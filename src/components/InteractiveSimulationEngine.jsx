import React, { useState } from 'react';

/**
 * InteractiveSimulationEngine — Motor V40
 * Especificação: simulador_hipertrofia_v40.json
 * Rotas: /aluno/acompanhamento?aluno_id=
 *
 * Props:
 *   alunoId (string|null)
 *   faseInicial (string) — 'fase_1' | 'fase_2' | 'fase_3'
 */
const InteractiveSimulationEngine = ({ alunoId = null, faseInicial = 'fase_1' }) => {
  const [faseClinica, setFaseClinica] = useState(faseInicial);

  const timeline = [
    { value: 'fase_1', label: 'Período 1: Adaptação Neural (Semanas 0–4)' },
    { value: 'fase_2', label: 'Período 2: Tensão Mecânica (Semanas 5–12)' },
    { value: 'fase_3', label: 'Período 3: Acomodação Biológica (Semanas 13–24)' },
  ];

  const logicHooks = {
    fase_1: {
      taxa_sintese: 70,
      taxa_label: '70%',
      corGauge: '#3b82f6',
      corBg: 'bg-blue-50',
      corBorder: 'border-blue-300',
      corText: 'text-blue-800',
      corBadge: 'bg-blue-100 text-blue-700',
      determinante: 'Coordenação Intramuscular e Inibição do OTG',
      feedback:
        'Fase de Ganhos Iniciais (Newbie/Neural Gains): A força sobe vertiginosamente devido à otimização do recrutamento de Unidades Motoras (SNC). A hipertrofia miofibrilar real ainda é incipiente.',
      intervencao:
        'Manter Sobrecarga Progressiva Linear. Foco estrito na técnica e no aumento gradual do Volume Load. A arquitetura não necessita de ondulações complexas.',
      icone: '🧠',
      risco: 'Baixo',
      corRisco: 'text-green-600',
    },
    fase_2: {
      taxa_sintese: 95,
      taxa_label: '95%',
      corGauge: '#10b981',
      corBg: 'bg-emerald-50',
      corBorder: 'border-emerald-300',
      corText: 'text-emerald-800',
      corBadge: 'bg-emerald-100 text-emerald-700',
      determinante: 'Volume-Load Equalizado (Tensão Mecânica)',
      feedback:
        'Pico Morfológico: O teto neural foi atingido. A hipertrofia agora depende do acúmulo de Tensão Mecânica e Estresse Metabólico (Moesgaard et al., 2022).',
      intervencao:
        'Monitoramento estrito de sRPE e Volume Load (Séries × Reps × Carga). O algoritmo deve assegurar que o volume total de trabalho seja progressivo e consistente.',
      icone: '💪',
      risco: 'Moderado',
      corRisco: 'text-amber-600',
    },
    fase_3: {
      taxa_sintese: 30,
      taxa_label: '30% (Risco de Platô)',
      corGauge: '#ef4444',
      corBg: 'bg-red-50',
      corBorder: 'border-red-300',
      corText: 'text-red-800',
      corBadge: 'bg-red-100 text-red-700',
      determinante: 'Gestão de Fadiga e Variação de Estímulo',
      feedback:
        'Efeito Teto (Acomodação Biológica): O músculo esquelético tornou-se refratário ao estímulo monótono. A Carga Constante falha em recrutar Fibras IIx virgens. Risco de Overtraining periférico.',
      intervencao:
        'Gatilho de Periodização Acionado: O V40 deve transitar para Periodização em Blocos ou Ondulatória Diária (DUP). A variação extrema de zonas de intensidade (Sessão Mista – Bartolomei 2023) é mandatória para quebrar o platô anabólico.',
      icone: '⚠️',
      risco: 'Alto',
      corRisco: 'text-red-600',
    },
  };

  const d = logicHooks[faseClinica];
  const circumference = 2 * Math.PI * 45;
  const strokeDash = (d.taxa_sintese / 100) * circumference;

  return (
    <div className="bg-white rounded-2xl shadow-lg p-6 space-y-6 font-sans">
      {/* Header */}
      <div className="border-b pb-4">
        <h2 className="text-xl font-bold text-gray-800">
          {d.icone} Monitorização de Determinantes da Hipertrofia Muscular
        </h2>
        <p className="text-xs text-gray-400 mt-1">
          Motor V40 · Moesgaard 2022 / Bartolomei 2023
          {alunoId && <> · Aluno: <span className="font-mono">{alunoId}</span></>}
        </p>
      </div>

      {/* Timeline selector */}
      <div>
        <p className="text-sm font-semibold text-gray-600 mb-2">Fase Clínica:</p>
        <div className="flex flex-col sm:flex-row gap-2">
          {timeline.map((t) => (
            <button
              key={t.value}
              onClick={() => setFaseClinica(t.value)}
              className={`flex-1 px-3 py-2 rounded-lg text-xs font-medium transition-all border ${
                faseClinica === t.value
                  ? `${d.corBg} ${d.corBorder} ${d.corText} font-bold`
                  : 'bg-gray-100 border-gray-200 text-gray-500 hover:bg-gray-200'
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>
      </div>

      {/* Dashboard clínico: 3 visualizadores */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">

        {/* GAUGE: Eficácia da Síntese Proteica */}
        <div className={`rounded-xl p-4 border ${d.corBg} ${d.corBorder} flex flex-col items-center`}>
          <p className="text-xs font-semibold text-gray-500 mb-2 text-center">Eficácia da Síntese Proteica (Via mTORC1)</p>
          <svg viewBox="0 0 100 100" className="w-24 h-24">
            <circle cx="50" cy="50" r="45" fill="none" stroke="#e5e7eb" strokeWidth="10" />
            <circle
              cx="50" cy="50" r="45" fill="none"
              stroke={d.corGauge} strokeWidth="10"
              strokeDasharray={`${strokeDash} ${circumference}`}
              strokeLinecap="round"
              transform="rotate(-90 50 50)"
              style={{ transition: 'stroke-dasharray 0.6s ease' }}
            />
            <text x="50" y="55" textAnchor="middle" fontSize="16" fontWeight="bold" fill={d.corGauge}>
              {d.taxa_sintese}%
            </text>
          </svg>
          <span className={`mt-2 text-xs px-2 py-1 rounded-full font-medium ${d.corBadge}`}>
            Risco de Platô: {d.risco}
          </span>
        </div>

        {/* HIGHLIGHT CARD: Determinante Primário */}
        <div className={`rounded-xl p-4 border ${d.corBg} ${d.corBorder} flex flex-col justify-center`}>
          <p className="text-xs font-semibold text-gray-500 mb-2">Determinante Primário do Crescimento</p>
          <p className={`text-sm font-bold ${d.corText} mb-3`}>{d.determinante}</p>
          <p className="text-xs text-gray-600 leading-relaxed">{d.feedback}</p>
        </div>

        {/* ACTION BOX: Manobra Algorítmica */}
        <div className="rounded-xl p-4 border border-gray-200 bg-gray-50 flex flex-col justify-center">
          <p className="text-xs font-semibold text-gray-500 mb-2">⚙️ Manobra Algorítmica (Motor V40)</p>
          <p className="text-xs text-gray-700 leading-relaxed">{d.intervencao}</p>
          <div className={`mt-3 text-xs font-bold ${d.corRisco}`}>
            Nível de Risco: {d.risco}
          </div>
        </div>
      </div>
    </div>
  );
};

export default InteractiveSimulationEngine;
