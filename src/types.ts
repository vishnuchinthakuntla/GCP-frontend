import type { LucideIcon } from "lucide-react";

export interface Job {
    id: number;
    Id?: number;
    jobName?: string;
    JobName?: string;
    status: string;
}

export interface DashboardData {
    observer: AgentData;
    rca: AgentData;
    decision: AgentData;
    quality: AgentDataWithSuccessFailed;
    healing: AgentDataWithSuccessFailed;
}

export interface AgentData {
    queued: Job[];
    inProgress: Job[];
}

export interface AgentDataWithSuccessFailed extends AgentData {
    successorfailed: Job[];
}

export interface TicketRaw {
    elapsedTime: string;
    ticketId: string;
    pipelineName: string;
    pipelineType: string;
    domain: string;
    priority: string;
    status: string;
    duration: string;
    assignedTo: string;
    slA_Breach: string;
    rootcause: string;
    adoTicketNo: string;
    ticketType: number;
}

export interface Ticket {
    id: string;
    name: string;
    desc: string;
    prio: string;
    status: string;
    age: string;
    ageCls: string;
    domain: string;
    source: string;
    owner: string;
    pipeline: string;
    sla: string;
    rcaCause: string;
    adoTicketId: string;
    slABreach: string;
    ticketType: number;
}

export interface LiveFeedMessage {
    agentName: string;
    name: string;
    status: string;
    createdTime: string;
}

export interface LiveFeedItem {
    name: string;
    badge: string;
    label: string;
    dot: string;
    time: string;
}

export interface TicketChartData {
    name: string;
    y: number;
    color?: string;
}

export interface TrendData {
    categories: string[];
    series: { name: string; data: number[] }[];
}

export interface PipelineRunSummary {
    totalPipelineRuns: number;
}

export interface MetricsData {
    observerJobs: Job[];
    rcaJobs: Job[];
    decisionJobs: Job[];
    dqJobs: Job[];
    selfHealingJobs: Job[];
    ticketResult: TicketChartData[];
    last7DaysTrend: TrendData;
    pipelineRunSummary: PipelineRunSummary[];
}

export type AgentId = 'observer' | 'rca' | 'decision' | 'healing' | 'quality' | 'selfservice' | 'governance';

export interface AgentConfig {
    id: AgentId;
    label: string;
    cardClass: string;
    badge: string;
}
