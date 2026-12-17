"use client";

import React, { useEffect, useState } from "react";
import { Brain, FolderKanban, LayoutDashboard } from "lucide-react";
import { DashboardViews } from "../components/DashboardViews";
import { WorkspaceModules } from "../components/WorkspaceModules";
import {
  addWorkspaceAction,
  DEFAULT_OVERVIEW,
  fetchOverview,
  resolveWorkspaceConflict,
  sendChatMessage,
  toggleWorkspaceAction,
  uploadWorkspaceDocument,
} from "../lib/api";
import { OverviewPayload } from "../lib/types";

const WORKSPACES = ["Personal", "Company 1", "Company 2", "Company 6"];

export default function HomePage() {
  const [workspace, setWorkspace] = useState("Personal");
  const [tab, setTab] = useState<"dashboard" | "workspace">("dashboard");
  const [data, setData] = useState<OverviewPayload>(DEFAULT_OVERVIEW);
  const [focusActive, setFocusActive] = useState(false);

  useEffect(() => {
    let mounted = true;
    fetchOverview(workspace).then((payload) => {
      if (mounted) setData(payload);
    });
    return () => {
      mounted = false;
    };
  }, [workspace]);

  const handleToggleAction = async (id: string) => {
    const updated = await toggleWorkspaceAction(id, data.actions);
    const openCount = updated.filter((x) => !x.done).length;
    setData((prev) => ({
      ...prev,
      actions: updated,
      metrics: { ...prev.metrics, open_tasks: openCount },
    }));
  };

  const handleAddAction = async (title: string, priority: string, due: string) => {
    const updated = await addWorkspaceAction(title, priority, due, workspace, data.actions);
    const openCount = updated.filter((x) => !x.done).length;
    setData((prev) => ({
      ...prev,
      actions: updated,
      metrics: { ...prev.metrics, open_tasks: openCount },
    }));
  };

  const handleSendChat = async (message: string, focusMode: string) => {
    const res = await sendChatMessage(message, focusMode, workspace, data.chat_history);
    setData((prev) => ({
      ...prev,
      chat_history: res.history,
    }));
  };

  const handleUploadDoc = async (file: File | null, topic: string) => {
    const updatedDocs = await uploadWorkspaceDocument(file, topic, data.documents);
    setData((prev) => ({
      ...prev,
      documents: updatedDocs,
      metrics: {
        ...prev.metrics,
        items_saved_30d: prev.metrics.items_saved_30d + 1,
      },
    }));
  };

  const handleResolveConflict = async (id: string, resolution: string) => {
    const updatedConflicts = await resolveWorkspaceConflict(id, resolution, data.conflicts);
    const unresolved = updatedConflicts.filter((c) => !c.resolved).length;
    setData((prev) => ({
      ...prev,
      conflicts: updatedConflicts,
      metrics: { ...prev.metrics, unresolved_conflicts: unresolved },
    }));
  };

  return (
    <div className="min-h-screen bg-[#090c14] text-slate-100">
      <header className="sticky top-0 z-20 border-b border-slate-800/90 bg-[#0d111d]/95 backdrop-blur">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-4 py-3">
          <div className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-indigo-600 text-white">
              <Brain className="h-5 w-5" />
            </div>
            <div>
              <span className="text-sm font-bold tracking-wide text-white">LifeOS AI</span>
              <p className="text-[11px] text-slate-400">Unified Command & Knowledge Workspace</p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setTab("dashboard")}
              className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-medium transition ${
                tab === "dashboard" ? "bg-indigo-600 text-white" : "bg-slate-900 text-slate-300 hover:bg-slate-800"
              }`}
            >
              <LayoutDashboard className="h-3.5 w-3.5" />
              <span>Command & Focus</span>
            </button>
            <button
              type="button"
              onClick={() => setTab("workspace")}
              className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-medium transition ${
                tab === "workspace" ? "bg-indigo-600 text-white" : "bg-slate-900 text-slate-300 hover:bg-slate-800"
              }`}
            >
              <FolderKanban className="h-3.5 w-3.5" />
              <span>Docs, Graph & Tasks</span>
            </button>
          </div>

          <div className="flex items-center gap-2">
            <label htmlFor="ws-select" className="text-xs text-slate-400">
              Workspace:
            </label>
            <select
              id="ws-select"
              value={workspace}
              onChange={(e) => setWorkspace(e.target.value)}
              className="rounded-lg border border-slate-700 bg-slate-900 px-2.5 py-1.5 text-xs text-white focus:border-indigo-500 focus:outline-none"
            >
              {WORKSPACES.map((ws) => (
                <option key={ws} value={ws}>
                  {ws}
                </option>
              ))}
            </select>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-4 py-6">
        {tab === "dashboard" ? (
          <DashboardViews
            data={data}
            onToggleAction={handleToggleAction}
            onStartFocus={() => setFocusActive((v) => !v)}
            focusSessionActive={focusActive}
          />
        ) : (
          <WorkspaceModules
            data={data}
            onSendChat={handleSendChat}
            onUploadDoc={handleUploadDoc}
            onAddAction={handleAddAction}
            onToggleAction={handleToggleAction}
            onResolveConflict={handleResolveConflict}
          />
        )}
      </main>
    </div>
  );
}
