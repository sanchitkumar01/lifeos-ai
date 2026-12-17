import { ActionItem, ChatMessage, ConflictItem, DocumentItem, OverviewPayload } from "./types";

const BASE_URL = (process.env.NEXT_PUBLIC_API_URL || "").replace(/\/+$/, "");

export const DEFAULT_OVERVIEW: OverviewPayload = {
  workspace: "Personal",
  metrics: {
    focus_score: 86,
    productivity_score: 76,
    organization_score: 84,
    focus_streak: "7Days 3h 10m",
    spent_minutes: 408,
    items_saved_30d: 8656,
    freshness_pct: 94,
    open_tasks: 4,
    completed_tasks: 12,
    tasks_due_today: 1,
    overdue_tasks: 0,
    unresolved_conflicts: 3,
    total_memories: 7882,
    profile_completeness: 78,
  },
  weekly_series: [
    { day: "Sat", score: 52, focused_min: 95, multitask_min: 40, distraction_min: 20 },
    { day: "Sun", score: 56, focused_min: 110, multitask_min: 30, distraction_min: 15 },
    { day: "Mon", score: 74, focused_min: 150, multitask_min: 25, distraction_min: 12 },
    { day: "Tue", score: 68, focused_min: 135, multitask_min: 35, distraction_min: 18 },
    { day: "Wed", score: 86, focused_min: 175, multitask_min: 20, distraction_min: 10 },
    { day: "Thu", score: 82, focused_min: 160, multitask_min: 22, distraction_min: 12 },
    { day: "Fri", score: 96, focused_min: 180, multitask_min: 15, distraction_min: 8 },
  ],
  documents: [
    {
      id: "doc-1",
      name: "Product_Specs_v2.pdf",
      type: "PDF",
      size: "2.4 MB",
      pages: 11,
      chunks: 46,
      status: "Indexed",
      topic: "product",
      updated_at: "Today",
      summary: "Key specs: Quantum Core i9 processor, 24h battery life, 1.2kg weight.",
    },
    {
      id: "doc-2",
      name: "Pricing_2026_Update.pdf",
      type: "PDF",
      size: "1.1 MB",
      pages: 8,
      chunks: 47,
      status: "Indexed",
      topic: "pricing",
      updated_at: "2m ago",
      summary: "2026 pricing tiers and 12 months parts & labour warranty terms.",
    },
    {
      id: "doc-3",
      name: "Insurance_Policy.pdf",
      type: "PDF",
      size: "1.2 MB",
      pages: 11,
      chunks: 46,
      status: "Indexed",
      topic: "policy",
      updated_at: "Yesterday",
      summary: "Policy period begins on the effective date through the paid premium term (Page 10).",
    },
    {
      id: "doc-4",
      name: "Cloud_Security_Audit_Q3.pdf",
      type: "PDF",
      size: "1.8 MB",
      pages: 26,
      chunks: 2048,
      status: "Indexed",
      topic: "security",
      updated_at: "2d ago",
      summary: "Admin MFA enforcement, quarterly vulnerability audits, and threat automation.",
    },
  ],
  actions: [
    {
      id: "act-1",
      title: "Review Q2 project updates & prepare strategy deck",
      priority: "High",
      due: "Today, 11:00 AM",
      done: false,
      tag: "Focus",
    },
    {
      id: "act-2",
      title: "Fix login bug & verify RAG citations",
      priority: "High",
      due: "Today, 02:00 PM",
      done: false,
      tag: "Company 1",
    },
    {
      id: "act-3",
      title: "Database optimization & index check",
      priority: "Medium",
      due: "Tomorrow",
      done: false,
      tag: "Company 6",
    },
    {
      id: "act-4",
      title: "Call Mom & evening gym session",
      priority: "Low",
      due: "Today, 06:00 PM",
      done: false,
      tag: "Personal",
    },
  ],
  conflicts: [
    {
      id: "conf-1",
      title: "Warranty mismatch: 12 months parts & labour vs legacy CSV",
      source_a: "Pricing_2026_Update.pdf",
      source_b: "google-reviews-import.csv",
      severity: "Conflict",
      resolved: false,
    },
    {
      id: "conf-2",
      title": "After-hours emergency callout pricing gap in chat",
      source_a: "After-hours callout policy",
      source_b: "Chat Refusal Log (3 unresolved)",
      severity: "Refusal / Gap",
      resolved: false,
    },
    {
      id: "conf-3",
      title": "Showroom Saturday opening hours gap in chat logs",
      source_a: "Operations Schedule",
      source_b: "Unanswered User Queries (2 gaps)",
      severity: "Chat Gap",
      resolved: false,
    },
  ],
  integrations: [
    { name: "Google Calendar", status: "Connected", category: "Calendar" },
    { name: "Outlook Calendar", status: "Not Linked", category: "Calendar" },
    { name: "Google Drive, Notion & Slack", status: "Synced", category: "Knowledge" },
    { name: "Zoom & Voice Assistant", status: "Active", category: "Meetings" },
  ],
  chat_history: [
    {
      id: "init-1",
      role: "assistant",
      text: "Welcome to LifeOS AI. Ask about your documents, priorities, focus schedule, conflicts, or knowledge graph.",
      citations: [
        { source: "Product_Specs_v2.pdf", location: "Page 1, Overview" },
        { source: "Insurance_Policy.pdf", location: "Page 10, Policy Period" },
      ],
    },
  ],
  graph: {
    center: "LifeOS Brain",
    nodes: [
      { id: "n1", label: "Projects (6)", group: "Work", links: "Product Specs, Q2 Deck" },
      { id: "n2", label: "Goals (3)", group: "Growth", links: "Focus Streak, Learning" },
      { id: "n3", label: "Knowledge Base", group: "Docs", links: "4 Indexed Sources" },
      { id: "n4", label: "People & Teams", group: "Collaborators", links: "Product, Eng, Ops" },
      { id: "n5", label: "Conflicts & Gaps", group: "Quality", links: "Open Items & Citations" },
    ],
  },
  briefing: {
    greeting: "Good morning",
    summary: "Peak focus window is 09:00 AM - 11:30 AM. Automations and document indexing are active.",
    reminders: [
      "Personal Goals 2026 (Active)",
      "Bug Tracker & Security Audit (Active)",
      "Launch Checklist & Gym Session (Daily)",
    ],
    headlines: [
      "Product roadmap, pricing updates, and security audit indexed",
      "Focus efficiency is highest before 11:00 AM with minimal context switches",
    ],
  },
};

export async function fetchOverview(workspace: string): Promise<OverviewPayload> {
  if (!BASE_URL) return { ...DEFAULT_OVERVIEW, workspace };
  try {
    const res = await fetch(`${BASE_URL}/api/overview?workspace=${encodeURIComponent(workspace)}`, {
      cache: "no-store",
    });
    if (!res.ok) return { ...DEFAULT_OVERVIEW, workspace };
    const data = await res.json();
    return {
      ...DEFAULT_OVERVIEW,
      ...data,
      metrics: { ...DEFAULT_OVERVIEW.metrics, ...(data.metrics || {}) },
      weekly_series: Array.isArray(data.weekly_series) && data.weekly_series.length ? data.weekly_series : DEFAULT_OVERVIEW.weekly_series,
      documents: Array.isArray(data.documents) ? data.documents : DEFAULT_OVERVIEW.documents,
      actions: Array.isArray(data.actions) ? data.actions : DEFAULT_OVERVIEW.actions,
      conflicts: Array.isArray(data.conflicts) ? data.conflicts : DEFAULT_OVERVIEW.conflicts,
      integrations: Array.isArray(data.integrations) ? data.integrations : DEFAULT_OVERVIEW.integrations,
      chat_history: Array.isArray(data.chat_history) && data.chat_history.length ? data.chat_history : DEFAULT_OVERVIEW.chat_history,
      graph: data.graph?.nodes ? data.graph : DEFAULT_OVERVIEW.graph,
      briefing: data.briefing ? data.briefing : DEFAULT_OVERVIEW.briefing,
    };
  } catch {
    return { ...DEFAULT_OVERVIEW, workspace };
  }
}

export async function sendChatMessage(
  message: string,
  focusMode: string,
  workspace: string,
  currentHistory: ChatMessage[]
): Promise<{ reply: string; citations: { source: string; location: string }[]; history: ChatMessage[] }> {
  const cleanMsg = message.trim() || "Summarize workspace priorities";
  if (BASE_URL) {
    try {
      const res = await fetch(`${BASE_URL}/api/chat`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: cleanMsg, focus_mode: focusMode, workspace }),
      });
      if (res.ok) {
        const data = await res.json();
        if (data?.reply) {
          return {
            reply: data.reply,
            citations: Array.isArray(data.citations) ? data.citations : [],
            history: Array.isArray(data.history) ? data.history : currentHistory,
          };
        }
      }
    } catch {
      // Fallback below
    }
  }

  const citations = [
    { source: "Product_Specs_v2.pdf", location: "Page 2, Specs" },
    { source: "Insurance_Policy.pdf", location: "Page 10, Policy Period" },
  ];
  const reply = `[${focusMode} · ${workspace}] Response for "${cleanMsg}": Keep your 9:00 AM - 11:00 AM focus block protected, verify cited clauses, and close high-priority tasks first.`;
  const nextHistory: ChatMessage[] = [
    ...currentHistory,
    { id: `u-${Date.now()}`, role: "user", text: cleanMsg },
    { id: `a-${Date.now() + 1}`, role: "assistant", text: reply, citations },
  ];
  return { reply, citations, history: nextHistory };
}

export async function uploadWorkspaceDocument(
  file: File | null,
  topic: string,
  currentDocs: DocumentItem[]
): Promise<DocumentItem[]> {
  const docName = file?.name || "Workspace_Brief.txt";
  const kb = file ? Math.max(1, Math.round(file.size / 1024)) : 18;
  const sizeStr = kb >= 1024 ? `${(kb / 1024).toFixed(1)} MB` : `${kb} KB`;
  const chunks = Math.max(16, Math.min(200, kb * 2 + 12));
  const ext = docName.includes(".") ? docName.split(".").pop()!.toUpperCase() : "DOC";

  if (BASE_URL && file) {
    try {
      const form = new FormData();
      form.append("file", file);
      form.append("topic", topic || "general");
      const res = await fetch(`${BASE_URL}/api/documents/upload`, {
        method: "POST",
        body: form,
      });
      if (res.ok) {
        const data = await res.json();
        if (Array.isArray(data.documents)) return data.documents;
      }
    } catch {
      // Fallback below
    }
  }

  const created: DocumentItem = {
    id: `doc-${Date.now()}`,
    name: docName,
    type: ext,
    size: sizeStr,
    pages: Math.max(1, Math.round(chunks / 4)),
    chunks,
    status: "Indexed",
    topic: topic || "general",
    updated_at: "Just now",
    summary: `Indexed ${docName} (${sizeStr}, ${chunks} chunks) into local workspace state.`,
  };
  return [created, ...currentDocs];
}

export async function addWorkspaceAction(
  title: string,
  priority: string,
  due: string,
  workspace: string,
  currentActions: ActionItem[]
): Promise<ActionItem[]> {
  const cleanTitle = title.trim();
  if (!cleanTitle) return currentActions;

  if (BASE_URL) {
    try {
      const res = await fetch(`${BASE_URL}/api/actions`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ title: cleanTitle, priority, due, workspace }),
      });
      if (res.ok) {
        const data = await res.json();
        if (Array.isArray(data.actions)) return data.actions;
      }
    } catch {
      // Fallback below
    }
  }

  return [
    {
      id: `act-${Date.now()}`,
      title: cleanTitle,
      priority,
      due: due || "Today",
      done: false,
      tag: workspace,
    },
    ...currentActions,
  ];
}

export async function toggleWorkspaceAction(actionId: string, currentActions: ActionItem[]): Promise<ActionItem[]> {
  if (BASE_URL) {
    try {
      const res = await fetch(`${BASE_URL}/api/actions/${encodeURIComponent(actionId)}/toggle`, {
        method: "POST",
      });
      if (res.ok) {
        const data = await res.json();
        if (Array.isArray(data.actions)) return data.actions;
      }
    } catch {
      // Fallback below
    }
  }
  return currentActions.map((item) => (item.id === actionId ? { ...item, done: !item.done } : item));
}

export async function resolveWorkspaceConflict(
  conflictId: string,
  resolution: string,
  currentConflicts: ConflictItem[]
): Promise<ConflictItem[]> {
  if (BASE_URL) {
    try {
      const res = await fetch(`${BASE_URL}/api/conflicts/resolve`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ conflict_id: conflictId, resolution }),
      });
      if (res.ok) {
        const data = await res.json();
        if (Array.isArray(data.conflicts)) return data.conflicts;
      }
    } catch {
      // Fallback below
    }
  }
  return currentConflicts.map((c) =>
    c.id === conflictId ? { ...c, resolved: true, severity: `Resolved (${resolution})` } : c
  );
}
