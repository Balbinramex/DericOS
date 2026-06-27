# Deric OS v0.1 — Release Notes

**Versão:** 0.1.0  
**Modo:** Local-first  
**Data:** junho/2026

## O que existe

Deric OS v0.1 é um command center pessoal para operação diária. Sem login, sem banco próprio — dados base em mock + persistência local no navegador.

### Rotas

| Rota | Função |
|------|--------|
| `/dashboard` | Missão do dia, COO AI, System Signals, KPIs, Next Action, Active Focus |
| `/daily` | Daily Review — resumo, recomendação, plano top 3, checkout |
| `/projects` | Lista de projetos ativos |
| `/projects/[slug]` | Workspace por projeto — passes, tarefas, blockers, decisões |
| `/tasks` | Lista de tarefas, quick capture, toggles Done/Today |
| `/goals` | Objetivos estratégicos |
| `/integrations` | Status das integrações Balbino e Performance |
| `/status` | Visão operacional — versão, modo, integrações, dados locais |
| `/settings` | Configurações e reset de dados locais |

### Motor de execução

- `getExecutionRecommendation()` — recomenda próxima tarefa com score e reasons
- `getRankedOpenTasks()` — top N tarefas abertas
- Considera prioridade, status, projeto, tarefas do usuário e **sinais** de Balbino OS e Performance OS

### Persistência local (localStorage)

- Status de tarefas mock alteradas
- Tarefas criadas pelo usuário
- Production passes marcados nos workspaces

Chaves: `deric-os:tasks`, `deric-os:user-tasks`, `deric-os:project-passes`

### Projetos ativos

- Clientes Internacionais
- Balbino OS
- Conteúdo
- Deric Performance OS
- Livro

## Integrações

### Balbino OS

- Adapter: `getBalbinoIntegrationStatus()`
- Fonte real: Supabase (`NEXT_PUBLIC_BALBINO_SUPABASE_URL`, `NEXT_PUBLIC_BALBINO_SUPABASE_ANON_KEY`)
- Fallback: mock automático se env ausente ou erro de conexão
- Sinais usados: reservas hoje/futuras, recursos disponíveis, healthStatus

### Performance OS

- Adapter: `getPerformanceIntegrationStatus()`
- Fonte real: arquivo JSON local (`DERIC_PERFORMANCE_STATUS_PATH`)
- Fallback: mock automático se path ausente ou JSON inválido
- Sinais usados: readiness, sono, HRV, stress, recomendação de treino

### Command Center

- **System Signals** no Dashboard exibe cards Balbino + Performance
- **COO AI** combina mensagem base com sinais de readiness e reservas
- **Execution Engine** ajusta score de tarefas com base nos sinais

## Limitações

- Sem autenticação ou multi-usuário
- Sem banco de dados do Deric OS — tudo mock + localStorage
- KPIs do Dashboard ainda estáticos (mock)
- Goals page somente leitura
- Integrações dependem de configuração manual de env/path
- Reset local apaga apenas dados do Deric OS no navegador atual
- Mobile nav não inclui `/status` (disponível na sidebar desktop)

## Próximo passo sugerido

1. **v0.2 — Persistência confiável:** export/import de estado local ou sync opcional
2. **Performance OS live:** pipeline automático gerando JSON de status
3. **KPIs dinâmicos:** derivar métricas de tarefas e projetos reais
4. **Goals operacionais:** vincular metas a tarefas e passes
5. **Notificações / lembretes:** blocos de foco alinhados a reservas Balbino
