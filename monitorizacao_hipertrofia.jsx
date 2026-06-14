import React, { useState, useEffect } from 'react';

/**
 * Módulo V40: Simulador Interativo de Monitorização de Determinantes da Hipertrofia
 * Baseado em: Moesgaard et al. (2022) - Volume-Equated Models
 * Bartolomei et al. (2023) - Periodization Models
 * * Componente JSX desenhado para integração em painéis React/Next.js
 */

const MonitorizacaoHipertrofia = () => {
  // Estados de Configuração da Carga Externa e Interna
  const [fase, setFase] = useState('acumulacao');
  const [series, setSeries] = useState(4);
  const [repeticoes, setRepeticoes] = useState(12);
  const [carga, setCarga] = useState(70);
  const [duracao, setDuracao] = useState(70);
  const [rpe, setRpe] = useState(8.5);

  // Estados Calculados
  const [volumeLoad, setVolumeLoad] = useState(0);
  const [srpe, setSrpe] = useState(0);

  // Predefinições Biológicas das Fases
  const configuracoesFase = {
    acumulacao: {
      nome: 'Mesociclo 1 (Semanas 1-4): Acumulação Tensional',
      series: 4, repeticoes: 12, carga: 70, duracao: 70, rpe: 8.5,
      mecanismo: 'Alta Mecanotransdução e Estresse Metabólico. Forte indução da via mTORC1.',
      statusNeural: 'Acúmulo de Fadiga Periférica (Altíssimo)',
      cor: '#ef4444' // red-500
    },
    intensificacao: {
      nome: 'Mesociclo 2 (Semanas 5-8): Intensificação Equalizada',
      series: 4, repeticoes: 8, carga: 105, duracao: 60, rpe: 7.5,
      mecanismo: 'Adaptação Neural com Manutenção de Volume-Load (Volume-Equated).',
      statusNeural: 'Aumento na Taxa de Codificação (Alto Limiar Fibras IIx)',
      cor: '#f59e0b' // amber-500
    },
    tapering: {
      nome: 'Mesociclo 3 (Semanas 9-10): Polimento e Tapering',
      series: 3, repeticoes: 5, carga: 60, duracao: 40, rpe: 4.5,
      mecanismo: 'Recuperação Ativa. Dissipação da fadiga sináptica e supercompensação morfológica.',
      statusNeural: 'Regeneração Profunda (Baixo)',
      cor: '#10b981' // emerald-500
    }
  };

  // Atualiza métricas quando inputs mudam
  useEffect(() => {
    setVolumeLoad(series * repeticoes * carga);
    setSrpe(duracao * rpe);
  }, [series, repeticoes, carga, duracao, rpe]);

  // Aplicar Fase Selecionada
  const aplicarFase = (novaFase) => {
    const cfg = configuracoesFase[novaFase];
    setFase(novaFase);
    setSeries(cfg.series);
    setRepeticoes(cfg.repeticoes);
    setCarga(cfg.carga);
    setDuracao(cfg.duracao);
    setRpe(cfg.rpe);
  };

  const getPhaseData = () => configuracoesFase[fase];

  return (
    <div style={{ fontFamily: 'Inter, sans-serif', maxWidth: '900px', margin: '0 auto', background: '#0f172a', color: '#f8fafc', padding: '30px', borderRadius: '12px', boxShadow: '0 10px 25px rgba(0,0,0,0.5)' }}>
      
      {/* CABEÇALHO */}
      <div style={{ borderBottom: '1px solid #334155', paddingBottom: '20px', marginBottom: '20px' }}>
        <h2 style={{ margin: 0, fontSize: '24px', fontWeight: 700, color: '#38bdf8' }}>Painel V40: Determinantes da Hipertrofia</h2>
        <p style={{ margin: '5px 0 0 0', fontSize: '14px', color: '#94a3b8' }}>
          Simulador Dinâmico de Carga Externa (Volume-Load) e Carga Interna (sRPE)
        </p>
      </div>

      {/* CONTROLO DE FASES */}
      <div style={{ display: 'flex', gap: '10px', marginBottom: '30px' }}>
        {Object.keys(configuracoesFase).map((key) => (
          <button 
            key={key} 
            onClick={() => aplicarFase(key)}
            style={{ 
              flex: 1, padding: '12px', borderRadius: '8px', fontWeight: 'bold', cursor: 'pointer', transition: 'all 0.2s',
              background: fase === key ? configuracoesFase[key].cor : '#1e293b',
              color: fase === key ? '#fff' : '#94a3b8',
              border: `1px solid ${fase === key ? configuracoesFase[key].cor : '#334155'}`,
            }}
          >
            {key.toUpperCase()}
          </button>
        ))}
      </div>

      {/* INDICADORES DE FASE ATUAL */}
      <div style={{ background: '#1e293b', padding: '20px', borderRadius: '10px', marginBottom: '30px', borderLeft: `5px solid ${getPhaseData().cor}` }}>
        <h3 style={{ margin: '0 0 10px 0', color: '#fff', fontSize: '18px' }}>{getPhaseData().nome}</h3>
        <p style={{ margin: '0 0 5px 0', fontSize: '14px', color: '#cbd5e1' }}><strong>Mecanismo Bioquímico:</strong> {getPhaseData().mecanismo}</p>
        <p style={{ margin: 0, fontSize: '14px', color: '#cbd5e1' }}><strong>Impacto Nervoso Central:</strong> {getPhaseData().statusNeural}</p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '30px' }}>
        
        {/* ENGENHARIA DE CARGA EXTRINSECA E INTRINSECA (CONTROLES) */}
        <div>
          <h4 style={{ color: '#38bdf8', marginBottom: '15px' }}>Manipulação de Variáveis Biomecânicas</h4>
          
          <div style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
            <div>
              <label style={{ display: 'flex', justifyContent: 'space-between', fontSize: '13px', color: '#94a3b8', marginBottom: '5px' }}>
                <span>Séries (Volume Base)</span> <span>{series} sets</span>
              </label>
              <input type="range" min="1" max="10" value={series} onChange={(e) => setSeries(Number(e.target.value))} style={{ width: '100%' }} />
            </div>
            
            <div>
              <label style={{ display: 'flex', justifyContent: 'space-between', fontSize: '13px', color: '#94a3b8', marginBottom: '5px' }}>
                <span>Repetições (Tensão Mecânica)</span> <span>{repeticoes} reps</span>
              </label>
              <input type="range" min="1" max="30" value={repeticoes} onChange={(e) => setRepeticoes(Number(e.target.value))} style={{ width: '100%' }} />
            </div>

            <div>
              <label style={{ display: 'flex', justifyContent: 'space-between', fontSize: '13px', color: '#94a3b8', marginBottom: '5px' }}>
                <span>Carga Estimada (Kg)</span> <span>{carga} Kg</span>
              </label>
              <input type="range" min="10" max="250" value={carga} onChange={(e) => setCarga(Number(e.target.value))} style={{ width: '100%' }} />
            </div>

            <div style={{ marginTop: '10px' }}>
              <h4 style={{ color: '#38bdf8', marginBottom: '15px' }}>Avaliação Subjetiva (SNC)</h4>
              
              <label style={{ display: 'flex', justifyContent: 'space-between', fontSize: '13px', color: '#94a3b8', marginBottom: '5px' }}>
                <span>Duração da Sessão (min)</span> <span>{duracao} min</span>
              </label>
              <input type="range" min="10" max="120" value={duracao} onChange={(e) => setDuracao(Number(e.target.value))} style={{ width: '100%' }} />
              
              <label style={{ display: 'flex', justifyContent: 'space-between', fontSize: '13px', color: '#94a3b8', marginBottom: '5px', marginTop: '15px' }}>
                <span>RPE - Escala de Borg (1-10)</span> <span>{rpe} / 10</span>
              </label>
              <input type="range" min="1" max="10" step="0.5" value={rpe} onChange={(e) => setRpe(Number(e.target.value))} style={{ width: '100%' }} />
            </div>
          </div>
        </div>

        {/* METRICS DASHBOARD */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          
          {/* VOLUME LOAD */}
          <div style={{ background: 'rgba(56, 189, 248, 0.1)', border: '1px solid #0369a1', borderRadius: '10px', padding: '20px', textAlign: 'center' }}>
            <h5 style={{ margin: '0 0 10px 0', color: '#7dd3fc', fontSize: '14px', textTransform: 'uppercase', letterSpacing: '1px' }}>Carga Externa: Volume-Load</h5>
            <div style={{ fontSize: '36px', fontWeight: 'bold', color: '#fff' }}>{volumeLoad.toLocaleString('pt-PT')} <span style={{ fontSize: '16px', color: '#7dd3fc', fontWeight: 'normal' }}>Kg Totais</span></div>
            <p style={{ margin: '10px 0 0 0', fontSize: '12px', color: '#94a3b8' }}>
              Equalização Estrita: Fundamental para isolar a adaptação morfológica da hipertrofia (Moesgaard et al., 2022).
            </p>
          </div>

          {/* sRPE */}
          <div style={{ background: 'rgba(244, 63, 94, 0.1)', border: '1px solid #be123c', borderRadius: '10px', padding: '20px', textAlign: 'center' }}>
            <h5 style={{ margin: '0 0 10px 0', color: '#fda4af', fontSize: '14px', textTransform: 'uppercase', letterSpacing: '1px' }}>Carga Interna: sRPE</h5>
            <div style={{ fontSize: '36px', fontWeight: 'bold', color: '#fff' }}>{srpe.toFixed(0)} <span style={{ fontSize: '16px', color: '#fda4af', fontWeight: 'normal' }}>U.A.</span></div>
            <p style={{ margin: '10px 0 0 0', fontSize: '12px', color: '#94a3b8' }}>
              Impacto Fisiológico e Exaustão Neuroendócrina. Fadiga do sistema motor.
            </p>
          </div>

          {/* Risco / Tapering Analisador */}
          <div style={{ padding: '15px', borderRadius: '8px', background: srpe > 600 ? '#7f1d1d' : srpe < 200 ? '#14532d' : '#1e3a8a', transition: 'background 0.3s' }}>
            <div style={{ fontSize: '14px', fontWeight: 'bold', color: '#fff' }}>
              {srpe > 600 ? 'ALERTA: OVERREACHING METABÓLICO ⚠️' : srpe < 200 ? 'ZONA DE RECUPERAÇÃO / TAPERING ♻️' : 'ZONA DE SOBRECARGA PROGRESSIVA OPTIMIZADA ⚡'}
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default MonitorizacaoHipertrofia;
