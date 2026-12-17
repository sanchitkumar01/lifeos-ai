"use client";

import React, { useState } from "react";
import { Activity, Bell, Calendar, CheckCircle2, Clock, Cpu, Sparkles, TrendingUp } from "lucide-react";
import { ActionItem, IntegrationItem, OverviewPayload } from "../lib/types";

interface DashboardProps {
  data: OverviewPayload;
  onToggleAction: (id: string) => void;
  onStartFocus: () => void;
  focusSessionActive: boolean;
}

export function DashboardViews({ data, onToggleAction, onStartFocus, focusSessionActive }: DashboardProps) {
  const [timeframe, setTimeframe] = useState<"Daily" | "Weekly" | "Monthly">("Daily");
  const metrics = data.metrics;
  const series = data.weekly_series || [];

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-slate-800 bg-[#111625] p-5">
        <div>
          <div className="flex items-center gap-2 text-xs font-medium text-indigo-400">
            <Sparkles className="h-4 w-4" />
            <span>{data.workspace} Workspace · System Active</span>
          </div>
          <h1 className="mt-1 text-2xl font-bold text-white">
            {data.briefing.greeting} — Your AI Command & Focus Hub
          </h1>
          <p className="mt-1 text-sm text-slate-400">{data.briefing.summary}</p>
        </div>
        <div className="flex items-center gap-2">
          {(["Daily", "Weekly", "Monthly"] as const).map((tf) => (
            <button
              key={tf}
              type="button"
              onClick={() => setTimeframe(tf)}
              className={`rounded-lg px-3 py-1.5 text-xs font-medium transition ${
                timeframe === tf
                  ? "bg-indigo-600 text-white"
                  : "border border-slate-700 bg-slate-900/70 text-slate-300 hover:bg-slate-800"
              }`}
            >
              {tf}
            </button>
          ))}
          <button
            type="button"
            onClick={onStartFocus}
            className={`ml-1 rounded-lg px-3.5 py-1.5 text-xs font-semibold transition ${
              focusSessionActive
                ? "bg-emerald-600 text-white"
                : "bg-indigo-500 text-white hover:bg-indigo-400"
            }`}
          >
            {focusSessionActive ? "Focus Block Active (25m)" : "Start Focus"}
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <div className="rounded-2xl border border-slate-800 bg-[#111625] p-4">
          <div className="flex items-center justify-between text-xs text-slate-400">
            <span>Focus Score</span>
            <Activity className="h-4 w-4 text-indigo-400" />
          </div>
          <div className="mt-2 text-3xl font-bold text-white">{metrics.focus_score}%</div>
          <p className="mt-1 text-xs text-emerald-400">Streak: {metrics.focus_streak}</p>
        </div>

        <div className="rounded-2xl border border-slate-800 bg-[#111625] p-4">
          <div className="flex items-center justify-between text-xs text-slate-400">
            <span>Productivity & Org Score</span>
            <TrendingUp className="h-4 w-4 text-cyan-400" />
          </div>
          <div className="mt-2 text-3xl font-bold text-white">
            {metrics.productivity_score}/100 <span className="text-base font-normal text-slate-400">· {metrics.organization_score}%</span>
          </div>
          <p className="mt-1 text-xs text-slate-400">Active Time: {metrics.spent_minutes} min ({timeframe})</p>
        </div>

        <div className="rounded-2xl border border-slate-800 bg-[#111625] p-4">
          <div className="flex items-center justify-between text-xs text-slate-400">
            <span>Knowledge & Memories</span>
            <Cpu className="h-4 w-4 text-purple-400" />
          </div>
          <div className="mt-2 text-3xl font-bold text-white">{metrics.items_saved_30d.toLocaleString()}</div>
          <p className="mt-1 text-xs text-slate-400">
            Freshness: {metrics.freshness_pct}% · {metrics.total_memories.toLocaleString()} memories
          </p>
        </div>

        <div className="rounded-2xl border border-slate-800 bg-[#111625] p-4">
          <div className="flex items-center justify-between text-xs text-slate-400">
            <span>Open Tasks & Conflicts</span>
            <Clock className="h-4 w-4 text-amber-400" />
          </div>
          <div className="mt-2 text-3xl font-bold text-white">
            {metrics.open_tasks} <span className="text-base font-normal text-slate-400">open</span>
          </div>
          <p className="mt-1 text-xs text-amber-300">
            Due Today: {metrics.tasks_due_today} · Conflicts: {metrics.unresolved_conflicts}
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <div className="rounded-2xl border border-slate-800 bg-[#111625] p-5 lg:col-span-2">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-base font-semibold text-white">Weekly Productivity & Focus Flow</h2>
              <p className="text-xs text-slate-400">Focused minutes vs productivity index across the week</p>
            </div>
            <span className="rounded-full bg-indigo-500/15 px-3 py-1 text-xs font-medium text-indigo-300">
              Peak: Fri (96)
            </span>
          </div>

          <div className="mt-6 grid grid-cols-7 items-end gap-3 pt-4">
            {series.map((pt) => {
              const safeScore = Math.max(10, Math.min(100, Number(pt.score) || 50));
              return (
                <div key={pt.day} className="flex flex-col items-center gap-2">
                  <span className="text-[11px] font-semibold text-indigo-300">{safeScore}</span>
                  <div className="flex h-36 w-full max-w-[42px] items-end rounded-xl bg-slate-900/90 p-1">
                    <div
                      className="w-full rounded-lg bg-gradient-to-t from-indigo-600 to-cyan-400 transition-all"
                      style={{ height: `${safeScore}%` }}
                    />
                  </div>
                  <span className="text-xs text-slate-400">{pt.day}</span>
                </div>
              );
            })}
          </div>
        </div>

        <div className="rounded-2xl border border-slate-800 bg-[#111625] p-5">
          <div className="flex items-center justify-between">
            <h2 className="text-base font-semibold text-white">Today&apos;s Focus & Tasks</h2>
            <span className="text-xs text-slate-400">{data.actions.length} items</span>
          </div>
          <div className="mt-4 space-y-2.5">
            {data.actions.slice(0, 5).map((item: ActionItem) => (
              <button
                key={item.id}
                type="button"
                onClick={() => onToggleAction(item.id)}
                className="flex w-full items-start gap-3 rounded-xl border border-slate-800/90 bg-slate-900/60 p-3 text-left transition hover:border-indigo-500/50"
              >
                <CheckCircle2
                  className={`mt-0.5 h-4 w-4 shrink-0 ${
                    item.done ? "text-emerald-400" : "text-slate-500"
                  }`}
                />
                <div className="min-w-0 flex-1">
                  <p className={`text-sm font-medium ${item.done ? "line-through text-slate-500" : "text-slate-100"}`}>
                    {item.title}
                  </p>
                  <div className="mt-1 flex flex-wrap items-center gap-2 text-[11px] text-slate-400">
                    <span className="rounded bg-slate-800 px-1.5 py-0.5 text-indigo-300">{item.tag}</span>
                    <span>{item.priority}</span>
                    <span>· {item.due}</span>
                  </div>
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        <div className="rounded-2xl border border-slate-800 bg-[#111625] p-5">
          <div className="flex items-center gap-2 text-sm font-semibold text-white">
            <Bell className="h-4 w-4 text-amber-400" />
            <span>Daily Briefing & Active Reminders</span>
          </div>
          <ul className="mt-3 space-y-2 text-sm text-slate-300">
            {data.briefing.reminders.map((rem, idx) => (
              <li key={idx} className="rounded-lg bg-slate-900/70 px-3 py-2 text-xs">
                {rem}
              </li>
            ))}
          </ul>
          <div className="mt-4 border-t border-slate-800 pt-3">
            <p className="text-xs font-medium text-slate-400">Key Highlights</p>
            <ul className="mt-2 space-y-1.5 text-xs text-slate-300">
              {data.briefing.headlines.map((hl, i) => (
                <li key={i}>• {hl}</li>
              ))}
            </ul>
          </div>
        </div>

        <div className="rounded-2xl border border-slate-800 bg-[#111625] p-5">
          <div className="flex items-center gap-2 text-sm font-semibold text-white">
            <Calendar className="h-4 w-4 text-emerald-400" />
            <span>Connected Calendar & Workspace Sync</span>
          </div>
          <div className="mt-3 space-y-2.5">
            {data.integrations.map((intg: IntegrationItem, idx) => (
              <div
                key={idx}
                className="flex items-center justify-between rounded-xl border border-slate-800/80 bg-slate-900/60 px-3.5 py-2.5"
              >
                <div>
                  <p className="text-sm font-medium text-slate-100">{intg.name}</p>
                  <p className="text-[11px] text-slate-400">{intg.category}</p>
                </div>
                <span
                  className={`rounded-full px-2.5 py-1 text-xs font-medium ${
                    intg.status === "Connected" || intg.status === "Synced" || intg.status === "Active"
                      ? "bg-emerald-500/15 text-emerald-300"
                      : "bg-slate-800 text-slate-400"
                  }`}
                >
                  {intg.status}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
