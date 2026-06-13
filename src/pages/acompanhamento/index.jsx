/**
 * Página: /aluno/acompanhamento
 * Integra MonitorizacaoHipertrofia + InteractiveSimulationEngine
 * Preserva e enriquece o sistema existente sem substituir funcionalidades.
 */
import React from 'react';
import MonitorizacaoHipertrofia from '@/components/MonitorizacaoHipertrofia';
import InteractiveSimulationEngine from '@/components/InteractiveSimulationEngine';

export default function PageAcompanhamento() {
  // Detectar aluno_id da query string
  const alunoId =
    typeof window !== 'undefined'
      ? new URLSearchParams(window.location.search).get('aluno_id')
      : null;

  const handleSave = (dados) => {
    // TODO: POST para endpoint da API do painel.treinador.shop
    console.log('[V40] Sessão registrada:', dados);
  };

  return (
    <div className="min-h-screen bg-gray-100 p-4 space-y-6">
      <h1 className="text-2xl font-bold text-gray-800">
        Acompanhamento{alunoId ? ` — Aluno ${alunoId}` : ''}
      </h1>

      {/* Simulador Volume-Load + sRPE */}
      <MonitorizacaoHipertrofia
        alunoId={alunoId}
        onSave={handleSave}
      />

      {/* Motor V40 — Dashboard Clínico */}
      <InteractiveSimulationEngine
        alunoId={alunoId}
        faseInicial="fase_1"
      />
    </div>
  );
}
