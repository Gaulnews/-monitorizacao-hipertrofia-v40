# Módulo V40 — Monitorização de Hipertrofia

Repositório oficial dos componentes de monitorização e simulação para o painel `painel.treinador.shop`.

## Componentes

| Arquivo | Rota de integração | Descrição |
|---|---|---|
| `src/components/MonitorizacaoHipertrofia.jsx` | `/aluno/acompanhamento` | Simulador Volume-Load + sRPE (3 mesociclos) |
| `src/components/InteractiveSimulationEngine.jsx` | `/aluno/acompanhamento?aluno_id=` | Dashboard clínico V40 (3 fases biológicas) |
| `src/components/SimuladorGaraulet.jsx` | `/gestao` e `/periodizacao` | Determinantes do Emagrecimento (Garaulet 2026) |
| `src/data/simulador_hipertrofia_v40.json` | (config) | Especificação lógica do motor V40 |

## Stack

- **React / Next.js** (JSX)
- **Tailwind CSS** (classes utilitárias)
- **Recharts** (gauge e gráficos)

## Integração

```bash
# Instalar dependências
npm install recharts

# Importar componentes nas páginas desejadas
import MonitorizacaoHipertrofia from '@/components/MonitorizacaoHipertrofia';
import InteractiveSimulationEngine from '@/components/InteractiveSimulationEngine';
import SimuladorGaraulet from '@/components/SimuladorGaraulet';
```

## Referências Científicas

- Moesgaard et al. (2022) — Volume-Equated Models
- Bartolomei et al. (2023) — Periodization Models (Sessão Mista)
- Garaulet (2026) — Determinantes do Emagrecimento
