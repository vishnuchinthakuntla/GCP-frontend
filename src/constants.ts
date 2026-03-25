import type { AgentConfig } from './types';

export const STATUS_MAP: Record<string, { badge: string; label: string; dot: string }> = {
    QUEUED: { badge: 'b-pending', label: 'QUEUED', dot: 'dot-warn' },
    INPROGRESS: { badge: 'b-inprogress', label: 'IN PROGRESS', dot: 'dot-active' },
    TICKET_CREATED: { badge: 'b-inprogress', label: 'TICKET CREATED', dot: 'dot-active' },
    COMPLETED: { badge: 'b-completed', label: 'TICKET CREATED', dot: 'dot-active' },
    SENT_TO_DECISION: { badge: 'b-review', label: 'SENT TO DECISION', dot: 'dot-warn' },
    SENT_NOTIFICATION: { badge: 'b-review', label: 'SENT TO DECISION', dot: 'dot-warn' },
    SENT_TO_DQ: { badge: 'b-review', label: 'SENT TO DQ', dot: 'dot-warn' },
    SENT_TO_HUMAN: { badge: 'b-review', label: 'SENT TO HUMAN', dot: 'dot-warn' },
    SENT_TO_SELFHEALING: { badge: 'b-review', label: 'SENT TO SELF-HEALING', dot: 'dot-warn' },
    SENT_TO_RCA: { badge: 'b-review', label: 'SENT TO RCA', dot: 'dot-warn' },
};

export const PRIO_ORDER: Record<string, number> = { P1: 0, P2: 1, P3: 2, P4: 3 };

export const STATUS_CLS: Record<string, string> = {
    CRITICAL: 'ts-critical',
    'IN PROGRESS': 'ts-inprogress',
    PENDING: 'ts-pending',
    OPEN: 'ts-open',
};

export const AGENTS: AgentConfig[] = [
    { id: 'observer', label: 'Observer Agent', cardClass: 'card-observer', badge: 'ACTIVE' },
    { id: 'rca', label: 'RCA Agent', cardClass: 'card-rca', badge: 'ANALYSING' },
    { id: 'decision', label: 'Decision Agent', cardClass: 'card-decision', badge: 'AUTO-ROUTING' },
    { id: 'healing', label: 'Self-Healing Agent', cardClass: 'card-healing', badge: 'HEALING' },
    { id: 'quality', label: 'Data Quality Agent', cardClass: 'card-quality', badge: 'MONITORING' },
    { id: 'selfservice', label: 'Self-Service Agent', cardClass: 'card-selfservice', badge: 'ACTIVE' },
    { id: 'governance', label: 'Governance Agent', cardClass: 'card-governance', badge: 'ALERT' },
];

export const COLOR_MAP: Record<string, string> = {
    P1: '#F43F5E',
    P2: '#F5A524',
    P3: '#4F8EF7',
    P4: '#10D9A0',
};

export const SIGNALR_URL =
    location.hostname !== 'localhost'
        ? 'https://cg-dev-aiops-signalr-api-gkhydshzc4h5bybj.centralindia-01.azurewebsites.net/dashboardHub'
        : 'http://localhost:5083/dashboardHub';

export const SELF_SERVICE_BASE_URL = 'https://covalense-genai-vm-self-service-mcp.ngrok-free.dev';
