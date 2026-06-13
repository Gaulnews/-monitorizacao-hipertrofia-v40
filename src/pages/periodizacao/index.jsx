/**
 * Página: /periodizacao
 * Confluência completa: MonitorizacaoHipertrofia + InteractiveSimulationEngine + SimuladorGaraulet
 */
import React from 'react';
import MonitorizacaoHipertrofia from '@/components/MonitorizacaoHipertrofia';
import InteractiveSimulationEngine from '@/components/InteractiveSimulationEngine';
import SimuladorGaraulet from '@/components/SimuladorGaraulet';

export default function PagePeriodizacao() {
  const alunoId =
    typeof window !== 'undefined'
      ? new URLSearchParams(window.location.search).get('aluno_id')
      : null;

  return (
    <div className="min-h-screen bg-gray-100 p-4 space-y-6">
      <h1 className="text-2xl font-bold text-gray-800">Periodização</h1>
      <p className="text-sm text-gray-500">
        Confluência total: Volume-Load · Motor V40 · Determinantes Garaulet
      </p>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <MonitorizacaoHipertrofia alunoId={alunoId} />
        <SimuladorGaraulet alunoId={alunoId} />
      </div>

      <InteractiveSimulationEngine alunoId={alunoId} faseInicial="fase_1" />
    </div>
  );
}
