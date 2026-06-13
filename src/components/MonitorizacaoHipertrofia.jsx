import React, { useState, useEffect } from 'react';

/**
 * Módulo V40: Simulador Interativo de Monitorização de Determinantes da Hipertrofia
 * Baseado em:
 *   - Moesgaard et al. (2022) — Volume-Equated Models
 *   - Bartolomei et al. (2023) — Periodization Models (Sessão Mista)
 *
 * Props:
 *   alunoId (string|null) — se fornecido, habilita persistência por aluno
 *   onSave   (function)   — callback (dados) chamado ao registrar sessão
 */
const MonitorizacaoHipertrofia = ({ alunoId = null, onSave = null }) => {
  const [fase, setFase] = useState('acumulacao');
  const [series, setSeries] = useState(4);
  const [repeticoes, setRepeticoes] = useState(12);
  const [carga, setCarga] = useState(70);
  const [duracao, setDuracao] = useState(70);
  const [rpe, setRpe] = useState(8.5);
  const [volumeLoad, setVolumeLoad] = useState(0);
  const [srpe, setSrpe] = useState(0);
  const [salvo, setSalvo] = useState(false);

  const configuracoesFase = {
    acumulacao: {
      nome: 'Mesociclo 1 (Semanas 1-4): Acumulação Tensional',
      series: 4, repeticoes: 12, carga: 70, duracao: 70, rpe: 8.5,
      mecanismo: 'Alta Mecanotransdução e Estresse Metabólico. Forte indução da via mTORC1.',
      statusNeural: 'Acúmulo de Fadiga Periférica (Altíssimo)',
      cor: '#ef4444',
      corBg: 'bg-red-50',
      corBorder: 'border-red-400',
      corText: 'text-red-700',
      corBtn: 'bg-red-500 hover:bg-red-600',
    },
    intensificacao: {
      nome: 'Mesociclo 2 (Semanas 5-8): Intensificação Equalizada',
      series: 4, repeticoes: 8, carga: 105, duracao: 60, rpe: 7.5,
      mecanismo: 'Adaptação Neural com Manutenção de Volume-Load (Volume-Equated — Moesgaard 2022).',
      statusNeural: 'Aumento na Taxa de Codificação (Alto Limiar Fibras IIx)',
      cor: '#f59e0b',
      corBg: 'bg-amber-50',
      corBorder: 'border-amber-400',
      corText: 'text-amber-700',
      corBtn: 'bg-amber-500 hover:bg-amber-600',
    },
    tapering: {
      nome: 'Mesociclo 3 (Semanas 9-10): Polimento e Tapering',
      series: 3, repeticoes: 5, carga: 60, duracao: 40, rpe: 4.5,
      mecanismo: 'Recuperação Ativa. Dissipação da fadiga sináptica e supercompensação morfológica.',
      statusNeural: 'Regeneração Profunda (Baixo)',
      cor: '#10b981',
      corBg: 'bg-emerald-50',
      corBorder: 'border-emerald-400',
      corText: 'text-emerald-700',
      corBtn: 'bg-emerald-500 hover:bg-emerald-600',
    },
  };

  useEffect(() => {
    setVolumeLoad(series * repeticoes * carga);
    setSrpe(duracao * rpe);
    setSalvo(false);
  }, [series, repeticoes, carga, duracao, rpe]);

  const aplicarFase = (novaFase) => {
    const cfg = configuracoesFase[novaFase];
    setFase(novaFase);
    setSeries(cfg.series);
    setRepeticoes(cfg.repeticoes);
    setCarga(cfg.carga);
    setDuracao(cfg.duracao);
    setRpe(cfg.rpe);
  };

  const handleSave = () => {
    const dados = {
      alunoId,
      fase,
      series, repeticoes, carga, duracao, rpe,
      volumeLoad, srpe,
      timestamp: new Date().toISOString(),
    };
    if (onSave) onSave(dados);
    setSalvo(true);
  };

  const cfg = configuracoesFase[fase];
  const maxVL = 4 * 12 * 150; // referência máxima para barra
  const maxSRPE = 90 * 10;

  return (
    <div className="bg-white rounded-2xl shadow-lg p-6 space-y-6 font-sans">
      {/* Cabeçalho */}
      <div className="border-b pb-4">
        <h2 className="text-xl font-bold text-gray-800">
          🏋️ Simulador Dinâmico — Carga Externa (Volume-Load) &amp; Carga Interna (sRPE)
        </h2>
        {alunoId && (
          <p className="text-sm text-gray-400 mt-1">Aluno ID: <span className="font-mono">{alunoId}</span></p>
        )}
        <p className="text-xs text-gray-500 mt-1">
          Baseado em Moesgaard et al. (2022) · Bartolomei et al. (2023)
        </p>
      </div>

      {/* Seletor de Fase */}
      <div>
        <p className="text-sm font-semibold text-gray-600 mb-2">Selecionar Mesociclo:</p>
        <div className="flex flex-wrap gap-2">
          {Object.entries(configuracoesFase).map(([key, val]) => (
            <button
              key={key}
              onClick={() => aplicarFase(key)}
              className={`px-4 py-2 rounded-lg text-sm font-medium text-white transition-all ${
                fase === key ? val.corBtn + ' ring-2 ring-offset-2 ring-gray-400' : 'bg-gray-300 hover:bg-gray-400 text-gray-700'
              }`}
            >
              {key.charAt(0).toUpperCase() + key.slice(1)}
            </button>
          ))}
        </div>
        <div className={`mt-3 rounded-lg p-3 border ${cfg.corBg} ${cfg.corBorder}`}>
          <p className={`text-sm font-semibold ${cfg.corText}`}>{cfg.nome}</p>
          <p className="text-xs text-gray-600 mt-1">🔬 {cfg.mecanismo}</p>
          <p className="text-xs text-gray-500">⚡ SNC: {cfg.statusNeural}</p>
        </div>
      </div>

      {/* Controles de Carga Externa */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div>
          <label className="block text-xs font-medium text-gray-600 mb-1">Séries: <span className="font-bold text-gray-800">{series}</span></label>
          <input type="range" min="1" max="8" value={series}
            onChange={e => setSeries(Number(e.target.value))}
            className="w-full accent-gray-700" />
        </div>
        <div>
          <label className="block text-xs font-medium text-gray-600 mb-1">Repetições: <span className="font-bold text-gray-800">{repeticoes}</span></label>
          <input type="range" min="1" max="20" value={repeticoes}
            onChange={e => setRepeticoes(Number(e.target.value))}
            className="w-full accent-gray-700" />
        </div>
        <div>
          <label className="block text-xs font-medium text-gray-600 mb-1">Carga (kg): <span className="font-bold text-gray-800">{carga}</span></label>
          <input type="range" min="10" max="200" step="5" value={carga}
            onChange={e => setCarga(Number(e.target.value))}
            className="w-full accent-gray-700" />
        </div>
      </div>

      {/* Controles de Carga Interna */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-xs font-medium text-gray-600 mb-1">Duração sessão (min): <span className="font-bold text-gray-800">{duracao}</span></label>
          <input type="range" min="10" max="120" value={duracao}
            onChange={e => setDuracao(Number(e.target.value))}
            className="w-full accent-blue-600" />
        </div>
        <div>
          <label className="block text-xs font-medium text-gray-600 mb-1">RPE (0–10): <span className="font-bold text-gray-800">{rpe}</span></label>
          <input type="range" min="1" max="10" step="0.5" value={rpe}
            onChange={e => setRpe(Number(e.target.value))}
            className="w-full accent-blue-600" />
        </div>
      </div>

      {/* Resultados */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="bg-gray-50 rounded-xl p-4 border border-gray-200">
          <p className="text-xs text-gray-500 font-medium">📦 Volume-Load (Carga Externa)</p>
          <p className="text-3xl font-extrabold text-gray-800 mt-1">{volumeLoad.toLocaleString('pt-BR')} <span className="text-sm font-normal text-gray-500">kg·reps</span></p>
          <div className="w-full bg-gray-200 rounded-full h-2 mt-2">
            <div
              className="h-2 rounded-full transition-all duration-500"
              style={{ width: `${Math.min((volumeLoad / maxVL) * 100, 100)}%`, backgroundColor: cfg.cor }}
            />
          </div>
          <p className="text-xs text-gray-400 mt-1">Referência máxima: {maxVL.toLocaleString('pt-BR')} kg·reps</p>
        </div>

        <div className="bg-blue-50 rounded-xl p-4 border border-blue-200">
          <p className="text-xs text-blue-600 font-medium">🧠 sRPE (Carga Interna)</p>
          <p className="text-3xl font-extrabold text-blue-800 mt-1">{srpe.toLocaleString('pt-BR')} <span className="text-sm font-normal text-blue-500">UA</span></p>
          <div className="w-full bg-blue-200 rounded-full h-2 mt-2">
            <div
              className="h-2 rounded-full bg-blue-500 transition-all duration-500"
              style={{ width: `${Math.min((srpe / maxSRPE) * 100, 100)}%` }}
            />
          </div>
          <p className="text-xs text-blue-400 mt-1">Referência máxima: {maxSRPE.toLocaleString('pt-BR')} UA</p>
        </div>
      </div>

      {/* Nota científica */}
      <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-3">
        <p className="text-xs text-yellow-800">
          <strong>Equalização Estrita (Moesgaard 2022):</strong> Fundamental para isolar a adaptação
          morfológica da hipertrofia. O Volume-Load deve ser mantido constante ao comparar fases para
          eliminar variáveis de confusão.
        </p>
      </div>

      {/* Botão de Registrar */}
      {onSave && (
        <button
          onClick={handleSave}
          disabled={salvo}
          className={`w-full py-3 rounded-xl font-semibold text-white transition-all ${
            salvo ? 'bg-green-400 cursor-not-allowed' : 'bg-gray-800 hover:bg-gray-900'
          }`}
        >
          {salvo ? '✅ Sessão Registrada' : '💾 Registrar Sessão'}
        </button>
      )}
    </div>
  );
};

export default MonitorizacaoHipertrofia;
