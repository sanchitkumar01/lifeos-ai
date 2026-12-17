"use client";

import React, { useState } from "react";
import { AlertTriangle, Check, FileText, Network, Plus, Send, Upload } from "lucide-react";
import { ActionItem, ChatMessage, ConflictItem, DocumentItem, OverviewPayload } from "../lib/types";

interface WorkspaceModulesProps {
  data: OverviewPayload;
  onSendChat: (msg: string, focusMode: string) => Promise<void>;
  onUploadDoc: (file: File | null, topic: string) => Promise<void>;
  onAddAction: (title: string, priority: string, due: string) => Promise<void>;
  onToggleAction: (id: string) => void;
  onResolveConflict: (id: string, resolution: string) => void;
}

const FOCUS_MODES = [
  "Answer questions",
  "Summarize reports",
  "Extract key insights",
  "Compare projects",
  "Draft documents",
];

export function WorkspaceModules({
  data,
  onSendChat,
  onUploadDoc,
  onAddAction,
  onToggleAction,
  onResolveConflict,
}: WorkspaceModulesProps) {
  const [prompt, setPrompt] = useState("");
  const [focusMode, setFocusMode] = useState("Answer questions");
  const [sending, setSending] = useState(false);

  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [topic, setTopic] = useState("general");
  const [uploading, setUploading] = useState(false);

  const [newTaskTitle, setNewTaskTitle] = useState("");
  const [newTaskPriority, setNewTaskPriority] = useState("High");
  const [newTaskDue, setNewTaskDue] = useState("Today");

  const [selectedNodeId, setSelectedNodeId] = useState<string>(data.graph.nodes[0]?.id || "n1");

  const handleChatSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!prompt.trim() || sending) return;
    setSending(true);
    try {
      await onSendChat(prompt, focusMode);
      setPrompt("");
    } finally {
      setSending(false);
    }
  };

  const handleDocUpload = async (e: React.FormEvent) => {
    e.preventDefault();
    if (uploading) return;
    setUploading(true);
    try {
      await onUploadDoc(selectedFile, topic);
      setSelectedFile(null);
    } finally {
      setUploading(false);
    }
  };

  const handleTaskSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTaskTitle.trim()) return;
    await onAddAction(newTaskTitle, newTaskPriority, newTaskDue);
    setNewTaskTitle("");
  };

  const activeNode = data.graph.nodes.find((n) => n.id === selectedNodeId) || data.graph.nodes[0];

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 gap-6 xl:grid-cols-3">
        <div className="rounded-2xl border border-slate-800 bg-[#111625] p-5 xl:col-span-1">
          <div className="flex items-center gap-2 text-base font-semibold text-white">
            <FileText className="h-4 w-4 text-indigo-400" />
            <span>Knowledge Base & Upload</span>
          </div>
          <p className="mt-1 text-xs text-slate-400">Upload PDF, TXT, MD, or DOCX for instant indexing.</p>

          <form onSubmit={handleDocUpload} className="mt-4 space-y-3 rounded-xl border border-dashed border-slate-700 bg-slate-900/60 p-3.5">
            <input
              type="file"
              onChange={(e) => setSelectedFile(e.target.files?.[0] || null)}
              className="block w-full text-xs text-slate-300 file:mr-3 file:rounded-lg file:border-0 file:bg-indigo-600 file:px-3 file:py-1.5 file:text-xs file:font-medium file:text-white hover:file:bg-indigo-500"
            />
            <div className="flex items-center gap-2">
              <input
                type="text"
                value={topic}
                onChange={(e) => setTopic(e.target.value)}
                placeholder="Topic tag (e.g. policy, specs)"
                className="flex-1 rounded-lg border border-slate-700 bg-slate-950 px-2.5 py-1.5 text-xs text-white focus:border-indigo-500 focus:outline-none"
              />
              <button
                type="submit"
                disabled={uploading}
                className="inline-flex items-center gap-1.5 rounded-lg bg-indigo-600 px-3 py-1.5 text-xs font-medium text-white hover:bg-indigo-500 disabled:opacity-50"
              >
                <Upload className="h-3.5 w-3.5" />
                <span>{uploading ? "Indexing..." : "Index"}</span>
              </button>
            </div>
          </form>

          <div className="mt-4 space-y-2.5 max-h-72 overflow-y-auto pr-1">
            {data.documents.map((doc: DocumentItem) => (
              <div key={doc.id} className="rounded-xl border border-slate-800 bg-slate-900/70 p-3">
                <div className="flex items-center justify-between gap-2">
                  <p className="truncate text-sm font-medium text-white">{doc.name}</p>
                  <span className="rounded bg-emerald-500/15 px-2 py-0.5 text-[11px] font-medium text-emerald-300">
                    {doc.status}
                  </span>
                </div>
                <p className="mt-1 text-xs text-slate-400">
                  {doc.type} · {doc.size} · {doc.chunks} chunks · {doc.updated_at}
                </p>
                <p className="mt-1.5 text-xs text-slate-300">{doc.summary}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="flex flex-col rounded-2xl border border-slate-800 bg-[#111625] p-5 xl:col-span-2">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h2 className="text-base font-semibold text-white">AI Document & Workspace Assistant</h2>
              <p className="text-xs text-slate-400">Contextual answers with source citations</p>
            </div>
            <div className="flex flex-wrap gap-1.5">
              {FOCUS_MODES.map((m) => (
                <button
                  key={m}
                  type="button"
                  onClick={() => setFocusMode(m)}
                  className={`rounded-full px-2.5 py-1 text-[11px] font-medium transition ${
                    focusMode === m
                      ? "bg-emerald-500/20 text-emerald-300 border border-emerald-500/40"
                      : "bg-slate-900 text-slate-400 border border-slate-800 hover:text-slate-200"
                  }`}
                >
                  {m}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-4 flex-1 space-y-3 max-h-80 overflow-y-auto rounded-xl bg-slate-950/70 p-4 border border-slate-800/80">
            {data.chat_history.map((msg: ChatMessage) => (
              <div
                key={msg.id}
                className={`rounded-xl p-3 text-sm ${
                  msg.role === "user"
                    ? "ml-auto max-w-[85%] bg-indigo-600/30 border border-indigo-500/40 text-white"
                    : "mr-auto max-w-[90%] bg-slate-900 border border-slate-800 text-slate-200"
                }`}
              >
                <p>{msg.text}</p>
                {msg.citations && msg.citations.length > 0 && (
                  <div className="mt-2 flex flex-wrap gap-1.5">
                    {msg.citations.map((c, i) => (
                      <span
                        key={i}
                        className="rounded bg-indigo-500/15 px-2 py-0.5 text-[11px] text-indigo-300 border border-indigo-500/25"
                      >
                        {c.source} — {c.location}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>

          <form onSubmit={handleChatSubmit} className="mt-3 flex items-center gap-2">
            <input
              type="text"
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              placeholder="Ask about policy period, V2 specs, security audit, or priorities..."
              className="flex-1 rounded-xl border border-slate-700 bg-slate-900 px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-indigo-500 focus:outline-none"
            />
            <button
              type="submit"
              disabled={sending}
              className="inline-flex items-center gap-1.5 rounded-xl bg-indigo-600 px-4 py-2.5 text-sm font-medium text-white hover:bg-indigo-500 disabled:opacity-50"
            >
              <Send className="h-4 w-4" />
              <span>{sending ? "Sending..." : "Send"}</span>
            </button>
          </form>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <div className="rounded-2xl border border-slate-800 bg-[#111625] p-5">
          <div className="flex items-center gap-2 text-base font-semibold text-white">
            <Network className="h-4 w-4 text-cyan-400" />
            <span>Knowledge Graph & Connections</span>
          </div>
          <p className="mt-1 text-xs text-slate-400">Select a node to inspect connected workspace entities.</p>

          <div className="mt-4 flex flex-wrap gap-2">
            {data.graph.nodes.map((node) => (
              <button
                key={node.id}
                type="button"
                onClick={() => setSelectedNodeId(node.id)}
                className={`rounded-xl border px-3 py-2 text-xs font-medium transition ${
                  activeNode?.id === node.id
                    ? "border-cyan-400 bg-cyan-500/15 text-cyan-200"
                    : "border-slate-800 bg-slate-900 text-slate-300 hover:border-slate-700"
                }`}
              >
                {node.label}
              </button>
            ))}
          </div>

          {activeNode && (
            <div className="mt-4 rounded-xl border border-slate-800 bg-slate-950/70 p-4">
              <p className="text-xs uppercase tracking-wider text-cyan-400">{activeNode.group}</p>
              <h3 className="mt-1 text-base font-semibold text-white">{activeNode.label}</h3>
              <p className="mt-1 text-xs text-slate-300">Connected to {data.graph.center}: {activeNode.links}</p>
            </div>
          )}
        </div>

        <div className="rounded-2xl border border-slate-800 bg-[#111625] p-5">
          <div className="flex items-center gap-2 text-base font-semibold text-white">
            <AlertTriangle className="h-4 w-4 text-amber-400" />
            <span>Conflicts, Refusals & Knowledge Gaps</span>
          </div>
          <p className="mt-1 text-xs text-slate-400">Resolve conflicting sources or unanswered chat gaps.</p>

          <div className="mt-4 space-y-2.5">
            {data.conflicts.map((c: ConflictItem) => (
              <div
                key={c.id}
                className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-800 bg-slate-900/70 p-3"
              >
                <div className="min-w-0 flex-1">
                  <p className="text-sm font-medium text-white">{c.title}</p>
                  <p className="mt-0.5 text-xs text-slate-400">
                    {c.source_a} ↔ {c.source_b} · <span className="text-amber-300">{c.severity}</span>
                  </p>
                </div>
                {c.resolved ? (
                  <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/15 px-2.5 py-1 text-xs text-emerald-300">
                    <Check className="h-3.5 w-3.5" /> Resolved
                  </span>
                ) : (
                  <button
                    type="button"
                    onClick={() => onResolveConflict(c.id, "Verified Source")}
                    className="rounded-lg bg-amber-500/20 px-3 py-1.5 text-xs font-medium text-amber-200 hover:bg-amber-500/30"
                  >
                    Resolve
                  </button>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="rounded-2xl border border-slate-800 bg-[#111625] p-5">
        <h2 className="text-base font-semibold text-white">Action Items & Reminders Manager</h2>
        <form onSubmit={handleTaskSubmit} className="mt-3 flex flex-wrap gap-2">
          <input
            type="text"
            value={newTaskTitle}
            onChange={(e) => setNewTaskTitle(e.target.value)}
            placeholder="Add a new action item, reminder, or deliverable..."
            className="min-w-[220px] flex-1 rounded-xl border border-slate-700 bg-slate-900 px-3.5 py-2 text-sm text-white placeholder:text-slate-500 focus:border-indigo-500 focus:outline-none"
          />
          <select
            value={newTaskPriority}
            onChange={(e) => setNewTaskPriority(e.target.value)}
            className="rounded-xl border border-slate-700 bg-slate-900 px-3 py-2 text-xs text-slate-200"
          >
            <option value="High">High Priority</option>
            <option value="Medium">Medium Priority</option>
            <option value="Low">Low Priority</option>
          </select>
          <input
            type="text"
            value={newTaskDue}
            onChange={(e) => setNewTaskDue(e.target.value)}
            placeholder="Due (e.g. Today, 5 PM)"
            className="w-40 rounded-xl border border-slate-700 bg-slate-900 px-3 py-2 text-xs text-slate-200"
          />
          <button
            type="submit"
            className="inline-flex items-center gap-1.5 rounded-xl bg-indigo-600 px-4 py-2 text-xs font-semibold text-white hover:bg-indigo-500"
          >
            <Plus className="h-4 w-4" />
            <span>Add Task</span>
          </button>
        </form>

        <div className="mt-4 grid grid-cols-1 gap-2.5 md:grid-cols-2">
          {data.actions.map((act: ActionItem) => (
            <button
              key={act.id}
              type="button"
              onClick={() => onToggleAction(act.id)}
              className="flex items-center justify-between rounded-xl border border-slate-800 bg-slate-900/60 px-3.5 py-2.5 text-left transition hover:border-slate-700"
            >
              <span className={`text-sm ${act.done ? "line-through text-slate-500" : "text-slate-100"}`}>
                {act.title}
              </span>
              <span className="ml-2 shrink-0 rounded bg-slate-800 px-2 py-0.5 text-[11px] text-slate-300">
                {act.priority} · {act.due}
              </span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
