from datetime import datetime
from typing import Optional
from fastapi import FastAPI, File, Form, UploadFile
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel

app = FastAPI(
    title="LifeOS AI Unified Workspace API",
    version="1.0.0",
    description="Zero-error unified backend supporting AI Workspace, RAG Docs, Knowledge Graph, Conflicts, Tasks, and Briefings.",
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=False,
    allow_methods=["*"],
    allow_headers=["*"],
)


class ChatRequest(BaseModel):
    message: str = ""
    focus_mode: str = "Answer questions"
    workspace: str = "Personal"


class ActionCreateRequest(BaseModel):
    title: str
    priority: str = "High"
    due: str = "Today"
    workspace: str = "Personal"


class ConflictResolveRequest(BaseModel):
    conflict_id: str
    resolution: str = "Accepted primary source"


STATE = {
    "workspace": "Personal",
    "focus_score": 86,
    "productivity_score": 76,
    "organization_score": 84,
    "focus_streak": "7Days 3h 10m",
    "spent_minutes": 408,
    "items_saved_30d": 8656,
    "freshness_pct": 94,
    "documents": [
        {
            "id": "doc-1",
            "name": "Product_Specs_v2.pdf",
            "type": "PDF",
            "size": "2.4 MB",
            "pages": 11,
            "chunks": 46,
            "status": "Indexed",
            "topic": "product",
            "updated_at": "Today",
            "summary": "Key specs: Quantum Core i9 processor, 24h battery life, 1.2kg weight, RAG indexing pipeline active.",
        },
        {
            "id": "doc-2",
            "name": "Pricing_2026_Update.pdf",
            "type": "PDF",
            "size": "1.1 MB",
            "pages": 8,
            "chunks": 47,
            "status": "Indexed",
            "topic": "pricing",
            "updated_at": "2m ago",
            "summary": "2026 pricing tiers, SLA terms, and 12 months parts & labour warranty coverage.",
        },
        {
            "id": "doc-3",
            "name": "Insurance_Policy.pdf",
            "type": "PDF",
            "size": "1.2 MB",
            "pages": 11,
            "chunks": 46,
            "status": "Indexed",
            "topic": "policy",
            "updated_at": "Yesterday",
            "summary": "Policy period begins on the effective date and runs through the paid premium period (Page 10).",
        },
        {
            "id": "doc-4",
            "name": "Cloud_Security_Audit_Q3.pdf",
            "type": "PDF",
            "size": "1.8 MB",
            "pages": 26,
            "chunks": 2048,
            "status": "Indexed",
            "topic": "security",
            "updated_at": "2d ago",
            "summary": "Recommendations: enforce MFA for admin access, run quarterly vulnerability audits, enable real-time threat automation.",
        },
    ],
    "actions": [
        {
            "id": "act-1",
            "title": "Review Q2 project updates & prepare strategy deck",
            "priority": "High",
            "due": "Today, 11:00 AM",
            "done": False,
            "tag": "Focus",
        },
        {
            "id": "act-2",
            "title": "Fix login bug & verify RAG document citations",
            "priority": "High",
            "due": "Today, 02:00 PM",
            "done": False,
            "tag": "Company 1",
        },
        {
            "id": "act-3",
            "title": "Database optimization & vector index check",
            "priority": "Medium",
            "due": "Tomorrow",
            "done": False,
            "tag": "Company 6",
        },
        {
            "id": "act-4",
            "title": "Call Mom & evening gym session",
            "priority": "Low",
            "due": "Today, 06:00 PM",
            "done": False,
            "tag": "Personal",
        },
    ],
    "conflicts": [
        {
            "id": "conf-1",
            "title": "Warranty mismatch: 12 months parts & labour vs legacy CSV import",
            "source_a": "Pricing_2026_Update.pdf",
            "source_b": "google-reviews-import.csv",
            "severity": "Conflict",
            "resolved": False,
        },
        {
            "id": "conf-2",
            "title": "After-hours emergency callout rate missing in quick Q&A",
            "source_a": "After-hours callout policy",
            "source_b": "Chat Refusal Log (3 unresolved)",
            "severity": "Refusal / Gap",
            "resolved": False,
        },
        {
            "id": "conf-3",
            "title": "Showroom Saturday opening hours gap in chat logs",
            "source_a": "Operations Schedule",
            "source_b": "Unanswered User Queries (2 gaps)",
            "severity": "Chat Gap",
            "resolved": False,
        },
    ],
    "integrations": [
        {"name": "Google Calendar", "status": "Connected", "category": "Calendar"},
        {"name": "Outlook Calendar", "status": "Not Linked", "category": "Calendar"},
        {"name": "Google Drive, Notion & Slack", "status": "Synced", "category": "Knowledge"},
        {"name": "Zoom & Voice Assistant", "status": "Active", "category": "Meetings"},
    ],
    "weekly_series": [
        {"day": "Sat", "score": 52, "focused_min": 95, "multitask_min": 40, "distraction_min": 20},
        {"day": "Sun", "score": 56, "focused_min": 110, "multitask_min": 30, "distraction_min": 15},
        {"day": "Mon", "score": 74, "focused_min": 150, "multitask_min": 25, "distraction_min": 12},
        {"day": "Tue", "score": 68, "focused_min": 135, "multitask_min": 35, "distraction_min": 18},
        {"day": "Wed", "score": 86, "focused_min": 175, "multitask_min": 20, "distraction_min": 10},
        {"day": "Thu", "score": 82, "focused_min": 160, "multitask_min": 22, "distraction_min": 12},
        {"day": "Fri", "score": 96, "focused_min": 180, "multitask_min": 15, "distraction_min": 8},
    ],
    "chat_history": [
        {
            "id": "msg-1",
            "role": "assistant",
            "text": "Welcome to LifeOS AI. Ask about your documents, priorities, focus schedule, conflicts, or knowledge graph.",
            "citations": [
                {"source": "Product_Specs_v2.pdf", "location": "Page 1, Overview"},
                {"source": "Insurance_Policy.pdf", "location": "Page 10, Policy Period"},
            ],
        }
    ],
}


@app.get("/")
def root():
    return {"service": "LifeOS AI Backend", "status": "healthy", "docs": "/docs"}


@app.get("/api/health")
def health_check():
    return {"status": "ok", "timestamp": datetime.utcnow().isoformat()}


@app.get("/api/overview")
def get_overview(workspace: str = "Personal"):
    open_tasks = sum(1 for item in STATE["actions"] if not item.get("done"))
    completed_tasks = sum(1 for item in STATE["actions"] if item.get("done"))
    unresolved_conflicts = sum(1 for item in STATE["conflicts"] if not item.get("resolved"))

    return {
        "workspace": workspace or "Personal",
        "metrics": {
            "focus_score": STATE["focus_score"],
            "productivity_score": STATE["productivity_score"],
            "organization_score": STATE["organization_score"],
            "focus_streak": STATE["focus_streak"],
            "spent_minutes": STATE["spent_minutes"],
            "items_saved_30d": STATE["items_saved_30d"],
            "freshness_pct": STATE["freshness_pct"],
            "open_tasks": open_tasks,
            "completed_tasks": completed_tasks,
            "tasks_due_today": 1,
            "overdue_tasks": 0,
            "unresolved_conflicts": unresolved_conflicts,
            "total_memories": 7834 + len(STATE["documents"]) * 12,
            "profile_completeness": 78,
        },
        "weekly_series": STATE["weekly_series"],
        "documents": STATE["documents"],
        "actions": STATE["actions"],
        "conflicts": STATE["conflicts"],
        "integrations": STATE["integrations"],
        "chat_history": STATE["chat_history"],
        "graph": {
            "center": "LifeOS Brain",
            "nodes": [
                {"id": "n1", "label": "Projects (6)", "group": "Work", "links": "Product Specs, Q2 Deck"},
                {"id": "n2", "label": "Goals (3)", "group": "Growth", "links": "Focus Streak, Learning"},
                {"id": "n3", "label": "Knowledge Base", "group": "Docs", "links": f"{len(STATE['documents'])} Indexed Sources"},
                {"id": "n4", "label": "People & Teams", "group": "Collaborators", "links": "Product, Eng, Ops"},
                {"id": "n5", "label": "Conflicts & Gaps", "group": "Quality", "links": f"{unresolved_conflicts} Open Items"},
            ],
        },
        "briefing": {
            "greeting": "Good morning",
            "summary": "Peak focus window is 09:00 AM - 11:30 AM. Automations and document indexing are active.",
            "reminders": [
                "Personal Goals 2026 (Active)",
                "Bug Tracker & Security Audit (Active)",
                "Launch Checklist & Gym Session (Daily)",
            ],
            "headlines": [
                "Product roadmap, pricing updates, and security audit indexed",
                "Focus efficiency is highest before 11:00 AM with minimal context switches",
            ],
        },
    }


@app.post("/api/chat")
def chat_endpoint(req: ChatRequest):
    prompt = (req.message or "").strip() or "Give me a workspace summary and top priorities"
    mode = (req.focus_mode or "Answer questions").strip()

    lower = prompt.lower()
    if "policy" in lower or "insurance" in lower:
        answer = (
            f"[{mode}] According to Insurance_Policy.pdf (Page 10), the policy period starts on the "
            "effective date and ends at the end of the policy period for which the premium was paid."
        )
        citations = [{"source": "Insurance_Policy.pdf", "location": "Page 10, Policy Period"}]
    elif "spec" in lower or "v2" in lower or "product" in lower:
        answer = (
            f"[{mode}] Based on Product_Specs_v2.pdf, key V2 specifications are: Quantum Core i9 processor, "
            "24-hour battery life, and 1.2kg lightweight chassis."
        )
        citations = [{"source": "Product_Specs_v2.pdf", "location": "Page 2, Hardware Specs"}]
    elif "security" in lower or "cloud" in lower or "mfa" in lower:
        answer = (
            f"[{mode}] From Cloud_Security_Audit_Q3.pdf: enforce MFA on all administrative accounts, "
            "run quarterly vulnerability assessments, and enable automated threat response."
        )
        citations = [{"source": "Cloud_Security_Audit_Q3.pdf", "location": "Pages 12-14, Sec 4.2-5.1"}]
    else:
        answer = (
            f"[{mode} · {req.workspace}] For '{prompt}': prioritize deep focus work between 9:00 AM and 11:00 AM, "
            "review open action items, and resolve any document conflicts so your knowledge base stays 94%+ fresh."
        )
        citations = [
            {"source": "Product_Specs_v2.pdf", "location": "Page 1, Index"},
            {"source": "Pricing_2026_Update.pdf", "location": "Page 3, Summary"},
        ]

    user_msg = {"id": f"u-{len(STATE['chat_history']) + 1}", "role": "user", "text": prompt, "citations": []}
    ai_msg = {"id": f"a-{len(STATE['chat_history']) + 2}", "role": "assistant", "text": answer, "citations": citations}
    STATE["chat_history"].extend([user_msg, ai_msg])
    STATE["chat_history"] = STATE["chat_history"][-20:]

    return {"ok": True, "reply": answer, "citations": citations, "history": STATE["chat_history"]}


@app.post("/api/documents/upload")
async def upload_document(file: Optional[UploadFile] = File(default=None), topic: str = Form(default="general")):
    filename = file.filename if (file and file.filename) else "Workspace_Note.txt"
    raw = await file.read() if file else b"Sample workspace document content"
    size_bytes = len(raw)
    size_label = (
        f"{max(1, size_bytes // 1024)} KB"
        if size_bytes < 1024 * 1024
        else f"{round(size_bytes / (1024 * 1024), 1)} MB"
    )
    chunks = max(12, min(250, (size_bytes // 180) + 20))
    ext = filename.split(".")[-1].upper() if "." in filename else "DOC"

    new_doc = {
        "id": f"doc-{len(STATE['documents']) + 1}",
        "name": filename,
        "type": ext,
        "size": size_label,
        "pages": max(1, chunks // 4),
        "chunks": chunks,
        "status": "Indexed",
        "topic": (topic or "general").strip() or "general",
        "updated_at": "Just now",
        "summary": f"Indexed {filename} ({size_label}, {chunks} chunks) into active knowledge base.",
    }
    STATE["documents"].insert(0, new_doc)
    STATE["items_saved_30d"] += 1
    return {"ok": True, "document": new_doc, "documents": STATE["documents"]}


@app.post("/api/actions")
def create_action(req: ActionCreateRequest):
    title = (req.title or "").strip()
    if not title:
        title = "Follow up on workspace task"
    new_item = {
        "id": f"act-{len(STATE['actions']) + 1}",
        "title": title,
        "priority": req.priority if req.priority in {"High", "Medium", "Low"} else "High",
        "due": (req.due or "Today").strip() or "Today",
        "done": False,
        "tag": (req.workspace or "Personal").strip() or "Personal",
    }
    STATE["actions"].insert(0, new_item)
    return {"ok": True, "action": new_item, "actions": STATE["actions"]}


@app.post("/api/actions/{action_id}/toggle")
def toggle_action(action_id: str):
    for item in STATE["actions"]:
        if item["id"] == action_id:
            item["done"] = not bool(item.get("done"))
            return {"ok": True, "action": item, "actions": STATE["actions"]}
    return {"ok": True, "actions": STATE["actions"]}


@app.post("/api/conflicts/resolve")
def resolve_conflict(req: ConflictResolveRequest):
    for conflict in STATE["conflicts"]:
        if conflict["id"] == req.conflict_id:
            conflict["resolved"] = True
            conflict["severity"] = f"Resolved ({req.resolution or 'Verified'})"
            return {"ok": True, "conflict": conflict, "conflicts": STATE["conflicts"]}
    return {"ok": True, "conflicts": STATE["conflicts"]}
