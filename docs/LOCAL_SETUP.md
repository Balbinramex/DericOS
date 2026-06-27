# Deric OS — Local Setup

Guia para rodar o Deric OS v0.1 no seu ambiente local.

## Requisitos

- Node.js 20+
- npm

## Instalação

```bash
npm install
```

## Desenvolvimento

```bash
npm run dev
```

Abra [http://localhost:3000](http://localhost:3000). A rota `/` redireciona para `/dashboard`.

## Build de produção

```bash
npm run build
npm start
```

## Variáveis de ambiente

Copie `.env.example` para `.env.local`:

```bash
cp .env.example .env.local
```

### Balbino OS (Supabase)

```env
NEXT_PUBLIC_BALBINO_SUPABASE_URL=https://seu-projeto.supabase.co
NEXT_PUBLIC_BALBINO_SUPABASE_ANON_KEY=sua-chave-anon
```

Sem essas variáveis, o adapter retorna **mock** com `healthStatus: mock`.

Tabelas esperadas: `imoveis`, `itens_compartilhados`, `reservas`, `reservas_itens`.

### Performance OS (JSON local)

```env
DERIC_PERFORMANCE_STATUS_PATH=/caminho/absoluto/performance-status.json
```

Exemplo de payload:

```json
{
  "sleepHours": 6.4,
  "sleepScore": 78,
  "hrv": 84,
  "restingHeartRate": 46,
  "stress": 31,
  "readiness": 82,
  "trainingRecommendation": "Treino moderado recomendado",
  "lastSyncAt": "2026-06-23T08:00:00.000Z"
}
```

Sem path válido ou com JSON inválido, o adapter usa **mock** ou **error** com fallback mock.

## Como testar fallback mock

### Balbino

1. Deixe `NEXT_PUBLIC_BALBINO_SUPABASE_URL` e `NEXT_PUBLIC_BALBINO_SUPABASE_ANON_KEY` vazios
2. Reinicie `npm run dev`
3. Verifique `/integrations`, `/dashboard` (System Signals) ou `/status`
4. Badge deve mostrar **Mock** e texto "Usando dados mockados"

### Performance

1. Deixe `DERIC_PERFORMANCE_STATUS_PATH` vazio
2. Reinicie o dev server
3. Mesmas páginas — readiness mock ~82, badge **Mock**

### Simular erro

- Balbino: URL inválida ou credenciais erradas → `healthStatus: error`, fallback mock
- Performance: path para arquivo inexistente ou JSON malformado → `healthStatus: error`, fallback mock

## Dados locais

O Deric OS salva no `localStorage` do navegador:

| Chave | Conteúdo |
|-------|----------|
| `deric-os:tasks` | Status alterados de tarefas mock |
| `deric-os:user-tasks` | Tarefas criadas em `/tasks` |
| `deric-os:project-passes` | Passes marcados nos workspaces |

### Reset

Em **Settings → Reset Local Data**, confirme para limpar todas as chaves e recarregar a página.

Ou manualmente no DevTools:

```javascript
["deric-os:tasks", "deric-os:user-tasks", "deric-os:project-passes"].forEach(
  (key) => localStorage.removeItem(key)
);
location.reload();
```

## Verificação rápida

1. `/status` — versão 0.1.0, modo Local-first, contadores locais
2. `/dashboard` — Next Action e System Signals carregando
3. `/daily` — plano top 3 alinhado ao motor de execução
4. `/settings` — reset funcional

## Troubleshooting

| Problema | Solução |
|----------|---------|
| Integração sempre Mock | Confira `.env.local` e reinicie o dev server |
| Performance não conecta | Use path **absoluto**; JSON deve incluir todos os campos |
| Tarefas voltam ao default | Reset local ou aba anônima — mock base não persiste sozinho |
| Build falha por lockfile | Warning de workspace root é informativo; build deve passar |
