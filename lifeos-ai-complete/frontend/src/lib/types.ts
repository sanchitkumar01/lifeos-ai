export interface WeeklyPoint {
  day: string;
  score: number;
  focused_min: number;
  multitask_min: number;
  distraction_min: number;
}

export interface DocumentItem {
  id: string;
  name: string;
  type: string;
  size: string;
  pages: number;
  chunks: number;
  status: string;
  topic: string;
  updated_at: string;
  summary: string;
}

export interface ActionItem {
  id: string;
  title: string;
  priority: "High" | "Medium" | "Low" | string;
  due: string;
  done: boolean;
  tag: string;
}

export interface ConflictItem {
  id: string;
  title: string;
  source_a: string;
  source_b: string;
  severity: string;
  resolved: boolean;
}

export interface IntegrationItem {
  name: string;
  status: string;
  category: string;
}

export interface CitationItem {
  source: string;
  location: string;
}

export interface ChatMessage {
  id: string;
  role: "user" | "assistant";
  text: string;
  citations?: CitationItem[];
}

export interface GraphNode {
  id: string;
  label: string;
  group: string;
  links: string;
}

export interface OverviewMetrics {
  focus_score: number;
  productivity_score: number;
  organization_score: number;
  focus_streak: string;
  spent_minutes: number;
  items_saved_30d: number;
  freshness_pct: number;
  open_tasks: number;
  completed_tasks: number;
  tasks_due_today: number;
  overdue_tasks: number;
  unresolved_conflicts: number;
  total_memories: number;
  profile_completeness: number;
}

export interface OverviewPayload {
  workspace: string;
  metrics: OverviewMetrics;
  weekly_series: WeeklyPoint[];
  documents: DocumentItem[];
  actions: ActionItem[];
  conflicts: ConflictItem[];
  integrations: IntegrationItem[];
  chat_history: ChatMessage[];
  graph: {
    center: string;
    nodes: GraphNode[];
  };
  briefing: {
    greeting: string;
    summary: string;
    reminders: string[];
    headlines: string[];
  };
}
