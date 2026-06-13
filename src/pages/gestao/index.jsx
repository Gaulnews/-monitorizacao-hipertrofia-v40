/**
 * Página: /gestao
 * Integra SimuladorGaraulet com callback de ação urgente
 */
import React from 'react';
import SimuladorGaraulet from '@/components/SimuladorGaraulet';

export default function PageGestao() {
  const handleAcaoRequerida = ({ fase, dados, alunoId }) => {
    // TODO: disparar alerta/notificação no painel quando risco >= 80%
    console.warn('[Garaulet] Ação urgente requerida:', { fase, risco: dados.risco, alunoId });
  };

  return (
    <div className="min-h-screen bg-gray-100 p-4 space-y-6">
      <h1 className="text-2xl font-bold text-gray-800">Gestão</h1>
      <SimuladorGaraulet onAcaoRequerida={handleAcaoRequerida} />
    </div>
  );
}
