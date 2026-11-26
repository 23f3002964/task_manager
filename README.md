# Task Manager — Full-Stack Monorepo

A full-stack **TypeScript / Node.js** task management application organized as an npm workspaces monorepo with separate `backend` and `frontend` services.

---

## Architecture

```mermaid
flowchart LR
    A["Frontend Client<br/>(frontend/)"] <--> B["REST API Server<br/>(backend/)"]
    B <--> C["Task Persistence & State"]
```

---

## Workspace Structure

| Workspace | Role | Scripts |
|---|---|---|
| `frontend/` | Interactive client UI for creating, filtering, and updating tasks | `npm run dev --workspace=frontend` |
| `backend/` | REST API server handling task CRUD and validation | `npm run dev --workspace=backend` |

---

## Quick Start

```bash
npm run install:all
npm run dev
```
