import type {
  AppSettings,
  Goal,
  KPI,
  NavItem,
  Project,
  Task,
  ActiveFocus,
} from "@/types/deric-os";
import { getDaysUntilTrip } from "./date";

export const MISSION_OF_THE_DAY =
  "Conseguir o primeiro cliente internacional.";

export const MISSION_META = {
  impact: "★★★★★",
  estimatedTime: "3h",
  pillar: "Money",
  progress: 35,
} as const;

export const COO_AI_MESSAGE =
  "Hoje concentre sua energia apenas em Clientes Internacionais. Este projeto acelera todos os demais.";

export const NEXT_ACTION = {
  title: "Montar portfólio enxuto para clientes internacionais.",
  project: "Money",
  estimate: "45 min",
  impact: "★★★★★",
  href: "/tasks",
} as const;

export const ACTIVE_FOCUS = {
  name: "Clientes Internacionais",
  sprint: "Sprint 1 — First Client",
  status: "Em andamento",
  priority: "S",
  reason: "Este projeto acelera todos os demais.",
} as const satisfies ActiveFocus;

export const SYSTEM_STATUS = {
  mode: "Local-first",
  syncMessage: "Tudo sincronizado",
} as const;

export const NAV_ITEMS: NavItem[] = [
  { href: "/dashboard", label: "Dashboard", icon: "dashboard" },
  { href: "/daily", label: "Daily", icon: "daily" },
  { href: "/projects", label: "Projects", icon: "projects" },
  { href: "/tasks", label: "Tasks", icon: "tasks" },
  { href: "/goals", label: "Goals", icon: "goals" },
  { href: "/integrations", label: "Integrations", icon: "integrations" },
  { href: "/settings", label: "Settings", icon: "settings" },
];

export const STATUS_NAV_ITEM: NavItem = {
  href: "/status",
  label: "Status",
  icon: "status",
};

export const SIDEBAR_NAV_ITEMS: NavItem[] = [
  ...NAV_ITEMS.slice(0, -1),
  STATUS_NAV_ITEM,
  NAV_ITEMS[NAV_ITEMS.length - 1],
];

export const KPIs: KPI[] = [
  { label: "Projetos ativos", value: 3, trend: "Todos operacionais" },
  { label: "Tarefas hoje", value: 4, trend: "Execução prioritária" },
  { label: "Concluídas hoje", value: 0, trend: "Ainda não iniciado" },
  { label: "Conteúdos publicados", value: 0, trend: "Meta semanal: 7" },
  { label: "Clientes internacionais", value: "0/1", trend: "Meta julho" },
  {
    label: "Dias para viagem",
    value: getDaysUntilTrip(),
    trend: "Até 15/11/2026",
  },
];

export const FOCUS_PROJECTS: string[] = [
  "Clientes Internacionais",
  "Balbino OS",
  "Conteúdo",
  "Deric Performance OS",
  "Livro",
];

export const TASK_PROJECTS = FOCUS_PROJECTS;

export const TODAY_TASKS: string[] = [
  "Montar portfólio enxuto para clientes internacionais",
  "Separar 20 leads internacionais",
  "Enviar 10 mensagens de prospecção",
  "Publicar 1 vídeo em inglês",
];

export const PROJECTS: Project[] = [
  {
    id: "clientes-internacionais",
    name: "Clientes Internacionais",
    pillar: "Money",
    status: "Active",
    currentSprint: "Sprint 1 — First Client",
    priority: "S",
  },
  {
    id: "balbino-os",
    name: "Balbino OS",
    pillar: "Products",
    status: "Active",
    currentSprint: "Sprint 3.2 — Dashboard Real",
    priority: "A",
  },
  {
    id: "conteudo",
    name: "Conteúdo",
    pillar: "Content",
    status: "Active",
    currentSprint: "English Content Loop",
    priority: "B",
  },
  {
    id: "deric-performance-os",
    name: "Deric Performance OS",
    pillar: "Life",
    status: "Parked",
    currentSprint: "Milestone 8.1",
    priority: "B",
  },
  {
    id: "livro",
    name: "Livro",
    pillar: "Life",
    status: "Slow Burn",
    currentSprint: "Drafting",
    priority: "C",
  },
];

export const TASKS: Task[] = [
  {
    id: "task-1",
    title: "Montar portfólio enxuto para clientes internacionais",
    project: "Clientes Internacionais",
    priority: "S",
    status: "Today",
  },
  {
    id: "task-2",
    title: "Separar 20 leads internacionais",
    project: "Clientes Internacionais",
    priority: "S",
    status: "Today",
  },
  {
    id: "task-3",
    title: "Enviar 10 mensagens de prospecção",
    project: "Clientes Internacionais",
    priority: "A",
    status: "Today",
  },
  {
    id: "task-4",
    title: "Publicar 1 vídeo em inglês",
    project: "Conteúdo",
    priority: "A",
    status: "Today",
  },
  {
    id: "task-6",
    title: "Implementar dashboard real no Balbino OS",
    project: "Balbino OS",
    priority: "A",
    status: "Doing",
  },
  {
    id: "task-8",
    title: "Revisar capítulo 3 do livro",
    project: "Livro",
    priority: "C",
    status: "Done",
  },
];

export const GOALS: Goal[] = [
  {
    id: "goal-1",
    title: "Conseguir primeiro cliente internacional",
    deadline: "15/07/2026",
    pillar: "Money",
    progress: 0,
  },
  {
    id: "goal-2",
    title: "Fazer primeira viagem internacional de 2026",
    deadline: "15/11/2026",
    pillar: "Global",
    progress: 10,
  },
  {
    id: "goal-3",
    title: "Publicar conteúdo em inglês de forma consistente",
    deadline: "contínuo",
    pillar: "Content",
    progress: 5,
  },
  {
    id: "goal-4",
    title: "Transformar Deric OS em centro de comando",
    deadline: "30/06/2026",
    pillar: "Products",
    progress: 15,
  },
];

export const APP_SETTINGS: AppSettings = {
  systemName: "Deric OS",
  version: "0.1.0",
  mode: "Local-first",
  status: "MVP",
};
