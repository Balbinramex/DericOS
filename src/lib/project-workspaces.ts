import type { ProjectWorkspace } from "@/types/project-workspace";

export const PROJECT_WORKSPACES: ProjectWorkspace[] = [
  {
    slug: "clientes-internacionais",
    name: "Clientes Internacionais",
    pillar: "Money",
    status: "Active",
    priority: "S",
    currentSprint: "Sprint 1 — First Client",
    goal: {
      title: "Conseguir o primeiro cliente internacional",
      description:
        "Fechar contrato com um cliente internacional até julho, validando oferta, pricing e processo comercial em inglês.",
      deadline: "15/07/2026",
      progress: 35,
    },
    milestone: {
      name: "First Client Signed",
      description:
        "Primeiro contrato assinado com cliente internacional, com pagamento confirmado e escopo definido.",
      progress: 20,
    },
    sprint: {
      name: "Sprint 1 — First Client",
      objective:
        "Montar portfólio enxuto, listar leads e iniciar prospecção ativa em mercados-alvo.",
      startDate: "01/06/2026",
      endDate: "30/06/2026",
      status: "Em andamento",
    },
    nextAction: {
      title: "Montar portfólio enxuto para clientes internacionais",
      reason: "Sem portfólio, não existe prospecção confiável.",
      estimate: "45 min",
      priority: "S",
    },
    productionPasses: [
      { id: 1, name: "Oferta definida", completed: true },
      { id: 2, name: "Portfólio enxuto", completed: false },
      { id: 3, name: "Lista de leads", completed: false },
      { id: 4, name: "Mensagens enviadas", completed: false },
      { id: 5, name: "Primeira call marcada", completed: false },
      { id: 6, name: "Cliente fechado", completed: false },
    ],
    tasks: [
      {
        title: "Montar portfólio enxuto para clientes internacionais",
        priority: "S",
        status: "Today",
      },
      {
        title: "Separar 20 leads internacionais",
        priority: "S",
        status: "Today",
      },
      {
        title: "Enviar 10 mensagens de prospecção",
        priority: "A",
        status: "Doing",
      },
    ],
    blockers: "Nenhum bloqueador crítico.",
    decisions: [
      "Foco inicial será serviço de vídeo/marketing para clientes internacionais.",
      "Meta principal é fechar 1 cliente até 15/07/2026.",
      "Prospecção começa somente depois do portfólio mínimo.",
    ],
    notes:
      "Foco total em conversão. Portfólio deve ser curto, claro e em inglês. Priorizar mercados EUA e UK. Não dispersar em múltiplas ofertas neste sprint.",
  },
  {
    slug: "balbino-os",
    name: "Balbino OS",
    pillar: "Products",
    status: "Active",
    priority: "A",
    currentSprint: "Sprint 3.2 — Dashboard Real",
    goal: {
      title: "Entregar dashboard operacional real",
      description:
        "Substituir protótipos por dashboard funcional que o cliente usa diariamente para decisões.",
      deadline: "15/07/2026",
      progress: 55,
    },
    milestone: {
      name: "Dashboard Real Live",
      description:
        "Dashboard em produção com dados reais, usado pelo cliente em rotina diária.",
      progress: 48,
    },
    sprint: {
      name: "Sprint 3.2 — Dashboard Real",
      objective:
        "Implementar dashboard real com KPIs operacionais e layout responsivo.",
      startDate: "01/06/2026",
      endDate: "20/06/2026",
      status: "Em andamento",
    },
    nextAction: {
      title: "Implementar dashboard real no Balbino OS",
      reason: "Sem dados reais, o cliente não consegue operar o dia a dia.",
      estimate: "90 min",
      priority: "A",
    },
    productionPasses: [
      { id: 1, name: "Dashboard real data", completed: true },
      { id: 2, name: "Próximas reservas", completed: false },
      { id: 3, name: "Security pass", completed: false },
      { id: 4, name: "Mobile polish", completed: false },
      { id: 5, name: "Production deploy", completed: false },
    ],
    tasks: [
      {
        title: "Implementar dashboard real no Balbino OS",
        priority: "A",
        status: "Doing",
      },
      {
        title: "Integrar KPIs operacionais no layout",
        priority: "A",
        status: "Doing",
      },
      {
        title: "Validar responsividade mobile",
        priority: "B",
        status: "Waiting",
      },
    ],
    blockers: "Segurança/RLS precisa ser revisada antes de produção.",
    decisions: [
      "Dashboard deve carregar em menos de 2 segundos.",
      "Mobile polish vem depois do security pass.",
      "Deploy em produção só após validação com cliente.",
    ],
    notes:
      "Priorizar clareza visual e velocidade de carregamento. Dashboard deve responder em menos de 2s. Evitar over-engineering neste sprint.",
  },
  {
    slug: "conteudo",
    name: "Conteúdo",
    pillar: "Content",
    status: "Active",
    priority: "B",
    currentSprint: "English Content Loop",
    goal: {
      title: "Publicar conteúdo em inglês de forma consistente",
      description:
        "Estabelecer loop semanal de produção e publicação de conteúdo em inglês para autoridade internacional.",
      deadline: "contínuo",
      progress: 15,
    },
    milestone: {
      name: "7-Day Publishing Streak",
      description:
        "Publicar conteúdo em inglês por 7 dias consecutivos, mantendo qualidade e consistência.",
      progress: 10,
    },
    sprint: {
      name: "English Content Loop",
      objective:
        "Publicar 1 vídeo em inglês por semana e manter pipeline de ideias para 4 semanas.",
      startDate: "01/06/2026",
      endDate: "30/06/2026",
      status: "Em andamento",
    },
    nextAction: {
      title: "Publicar 1 vídeo em inglês",
      reason: "Consistência de publicação constrói autoridade internacional.",
      estimate: "120 min",
      priority: "A",
    },
    productionPasses: [
      { id: 1, name: "Script", completed: true },
      { id: 2, name: "Recording", completed: false },
      { id: 3, name: "Caption", completed: false },
      { id: 4, name: "Publish", completed: false },
      { id: 5, name: "Review metrics", completed: false },
    ],
    tasks: [
      {
        title: "Publicar 1 vídeo em inglês",
        priority: "A",
        status: "Today",
      },
      {
        title: "Gravar B-roll para próximo vídeo",
        priority: "B",
        status: "Waiting",
      },
      {
        title: "Revisar roteiro da semana 2",
        priority: "C",
        status: "Waiting",
      },
    ],
    blockers: "Falta decidir roteiro do próximo vídeo.",
    decisions: [
      "Meta semanal: 1 vídeo longo + 6 peças curtas.",
      "Temas prioritários: produto, execução e bastidores.",
      "Conteúdo sempre em inglês para mercado internacional.",
    ],
    notes:
      "Conteúdo deve reforçar posicionamento internacional. Temas: produto, execução e bastidores. Meta semanal: 7 peças (1 vídeo + 6 curtas).",
  },
  {
    slug: "deric-performance-os",
    name: "Deric Performance OS",
    pillar: "Life",
    status: "Parked",
    priority: "B",
    currentSprint: "Milestone 8.1",
    goal: {
      title: "Sistema pessoal de performance integrado",
      description:
        "Unificar treino, nutrição, sono e energia em um sistema único de acompanhamento pessoal.",
      deadline: "31/12/2026",
      progress: 40,
    },
    milestone: {
      name: "Milestone 8.1 — Recovery Protocol",
      description:
        "Protocolo de recuperação documentado e aplicado por 30 dias consecutivos.",
      progress: 35,
    },
    sprint: {
      name: "Milestone 8.1",
      objective:
        "Revisar protocolo de recuperação e definir métricas mínimas de acompanhamento.",
      startDate: "01/05/2026",
      endDate: "30/06/2026",
      status: "Pausado",
    },
    nextAction: {
      title: "Revisar protocolo de sono",
      reason: "Sono é a base do recovery engine e das métricas diárias.",
      estimate: "30 min",
      priority: "B",
    },
    productionPasses: [
      { id: 1, name: "Garmin sync", completed: true },
      { id: 2, name: "Dashboard trends", completed: true },
      { id: 3, name: "Recovery engine", completed: false },
      { id: 4, name: "Deployment", completed: false },
      { id: 5, name: "Daily briefing", completed: false },
    ],
    tasks: [
      {
        title: "Revisar protocolo de sono",
        priority: "B",
        status: "Waiting",
      },
      {
        title: "Atualizar planilha de métricas",
        priority: "C",
        status: "Waiting",
      },
    ],
    blockers: "Aguardando coleta consistente de dados Garmin.",
    decisions: [
      "Projeto pausado enquanto foco principal é Clientes Internacionais.",
      "Retomar após fechar primeiro cliente internacional.",
      "Daily briefing depende do recovery engine funcional.",
    ],
    notes:
      "Projeto pausado enquanto foco principal está em Clientes Internacionais. Retomar após fechar primeiro cliente.",
  },
  {
    slug: "livro",
    name: "Livro",
    pillar: "Life",
    status: "Slow Burn",
    priority: "C",
    currentSprint: "Drafting",
    goal: {
      title: "Completar primeiro rascunho do livro",
      description:
        "Escrever rascunho completo com narrativa clara, estrutura definida e voz autoral consistente.",
      deadline: "31/12/2026",
      progress: 25,
    },
    milestone: {
      name: "Draft Capítulo 1–3",
      description:
        "Três primeiros capítulos revisados e prontos para feedback de leitores beta.",
      progress: 30,
    },
    sprint: {
      name: "Drafting",
      objective:
        "Avançar capítulo 3 e consolidar outline dos capítulos 4–6.",
      startDate: "01/06/2026",
      endDate: "30/06/2026",
      status: "Slow burn",
    },
    nextAction: {
      title: "Escrever outline capítulos 4–6",
      reason: "Sem outline, o draft perde direção e ritmo narrativo.",
      estimate: "60 min",
      priority: "C",
    },
    productionPasses: [
      { id: 1, name: "Chapter draft", completed: true },
      { id: 2, name: "Emotional review", completed: false },
      { id: 3, name: "Rewrite pass", completed: false },
      { id: 4, name: "Final edit", completed: false },
      { id: 5, name: "Publish prep", completed: false },
    ],
    tasks: [
      {
        title: "Revisar capítulo 3 do livro",
        priority: "C",
        status: "Done",
      },
      {
        title: "Escrever outline capítulos 4–6",
        priority: "C",
        status: "Waiting",
      },
    ],
    blockers: "Precisa definir ritmo de escrita semanal.",
    decisions: [
      "Máximo de 2 sessões de escrita por semana.",
      "Não competir com projetos de receita neste ciclo.",
      "Foco em consistência, não volume.",
    ],
    notes:
      "Slow burn — 2 sessões de escrita por semana, no máximo. Não competir com projetos de receita. Foco em consistência, não volume.",
  },
];

export function getProjectWorkspace(slug: string): ProjectWorkspace | undefined {
  return PROJECT_WORKSPACES.find((workspace) => workspace.slug === slug);
}

export function getAllProjectSlugs(): string[] {
  return PROJECT_WORKSPACES.map((workspace) => workspace.slug);
}
