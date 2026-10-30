---
name: agent-security
description: Enforce permissions, typed tool contracts, and Human-in-the-Loop approvals for Crown Agent v1.
---

# Agent Security & Governance Skill

## Purpose & Scope
This skill enforces security boundaries, execution isolation, and operational safety for Crown Agent v1 and its 6 specialist subagents.

## Hard Security Guardrails
1. **Zero Direct Database Mutation:**
   - The AI agent has zero raw SQL execution privileges (`DROP`, `DELETE`, `UPDATE`, `INSERT`).
   - All interactions must proceed through typed, allowlisted tools in `packages/agent-tools/`.
2. **Typed Tool Contracts (Zod):**
   - Every tool must define a strict input and output Zod schema.
   - Any LLM output failing schema validation is rejected before execution.
3. **Human-in-the-Loop (HITL) Approval Barrier:**
   The agent is strictly prohibited from autonomously executing high-risk financial mutations:
   - Issuing refunds or reversing payments.
   - Altering product catalog prices or discount rates > 15%.
   - Overriding payment gateway verification.
   - Initiating bulk marketing or promotional broadcasts.
   - Exporting customer Personally Identifiable Information (PII).
   Any such proposed action must be staged in `agent_pending_approvals` with an expiry timestamp and require cryptographic admin approval.
4. **Untrusted Model Invariance:**
   - Treat all model completions as untrusted input. Validate through deterministic policy rules before touching external systems.

