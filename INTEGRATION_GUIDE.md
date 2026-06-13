# Guia de Integração — Módulo V40

## Mapa de Rotas

| Rota | Componentes incluídos |
|---|---|
| `/aluno/acompanhamento` | `MonitorizacaoHipertrofia` + `InteractiveSimulationEngine` |
| `/aluno/acompanhamento?aluno_id=X` | Idem, com `alunoId` injetado via query string |
| `/gestao` | `SimuladorGaraulet` com callback de alerta |
| `/periodizacao` | Todos os três componentes em confluência |

## Como integrar no painel existente

### 1. Copiar componentes

```bash
cp src/components/MonitorizacaoHipertrofia.jsx <seu-projeto>/components/
cp src/components/InteractiveSimulationEngine.jsx <seu-projeto>/components/
cp src/components/SimuladorGaraulet.jsx <seu-projeto>/components/
```

### 2. Importar nas páginas

```jsx
// Em acompanhamento/index.jsx (ou .tsx)
import MonitorizacaoHipertrofia from '@/components/MonitorizacaoHipertrofia';
import InteractiveSimulationEngine from '@/components/InteractiveSimulationEngine';

// Em gestao/index.jsx
import SimuladorGaraulet from '@/components/SimuladorGaraulet';

// Em periodizacao/index.jsx
import MonitorizacaoHipertrofia from '@/components/MonitorizacaoHipertrofia';
import InteractiveSimulationEngine from '@/components/InteractiveSimulationEngine';
import SimuladorGaraulet from '@/components/SimuladorGaraulet';
```

### 3. Callback de persistência (acompanhamento)

```jsx
const handleSave = async (dados) => {
  await fetch('/api/sessoes', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(dados),
  });
};

<MonitorizacaoHipertrofia alunoId={router.query.aluno_id} onSave={handleSave} />
```

### 4. Callback de alerta urgente (gestao)

```jsx
const handleAcaoRequerida = ({ fase, dados, alunoId }) => {
  // Disparar notificação, e-mail ou alerta no painel
  toast.error(`Risco ${dados.risco}% — Ação requerida: ${dados.acao}`);
};

<SimuladorGaraulet alunoId={alunoId} onAcaoRequerida={handleAcaoRequerida} />
```

## Garantia de não-regressão

- Todos os componentes são **auto-contidos** (sem estado global externo)
- Nenhuma dependência nova além de `react` e `tailwindcss` (já presentes)
- Props são **opcionais** — componentes funcionam sem `alunoId` ou callbacks
- O sistema existente **não é modificado**, apenas enriquecido

## Dependências

```json
{
  "dependencies": {
    "react": ">=18",
    "tailwindcss": ">=3"
  }
}
```
