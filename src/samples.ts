/**
 * Sample data for local development / testing.
 *
 * Covers the three SignalR events consumed by useSignalR:
 *   1. ReceiveTickerData  → TicketRaw[]
 *   2. ReceiveMetrics     → MetricsData
 *   3. ReceiveLiveFeed    → LiveFeedMessage
 */

import type {
  TicketRaw,
  MetricsData,
  Job,
  TicketChartData,
  TrendData,
  PipelineRunSummary,
  LiveFeedMessage,
  LiveFeedItem,
  DashboardData,
  Ticket,
} from './types';

/* ─── 1. ReceiveTickerData (TicketRaw[]) ─────────────────────────────── */

export const sampleTicketRawData: TicketRaw[] = [
  {
    ticketId: 'TKT-1001',
    pipelineName: 'ETL_Sales_Daily',
    pipelineType: 'ADF',
    domain: 'Sales',
    priority: 'P1',
    status: 'CRITICAL',
    elapsedTime: '2 hrs 15 mins',
    assignedTo: 'john.doe@company.com',
    slA_Breach: 'YES',
    rootcause: 'Source database timeout during extraction phase',
    adoTicketNo: 'ADO-5501',
    ticketType: 1,
    duration: '00:00:00'
  },
  {
    ticketId: 'TKT-1002',
    pipelineName: 'DQ_Finance_Check',
    pipelineType: 'Databricks',
    domain: 'Finance',
    priority: 'P2',
    status: 'IN PROGRESS',
    elapsedTime: '1 hrs 30 mins',
    assignedTo: 'jane.smith@company.com',
    slA_Breach: 'NO',
    rootcause: 'Schema drift detected in upstream table',
    adoTicketNo: 'ADO-5502',
    ticketType: 0,
    duration: '00:00:00'
  },
  {
    ticketId: 'TKT-1003',
    pipelineName: 'Ingest_Marketing_Events',
    pipelineType: 'ADF',
    domain: 'Marketing',
    priority: 'P3',
    status: 'PENDING',
    elapsedTime: '0 hrs 45 mins',
    assignedTo: 'alice.wonder@company.com',
    slA_Breach: 'NO',
    rootcause: 'Delayed API response from third-party provider',
    adoTicketNo: 'ADO-5503',
    ticketType: 0,
    duration: '00:00:00'
  },
  {
    ticketId: 'TKT-1004',
    pipelineName: 'Sync_HR_Records',
    pipelineType: 'Synapse',
    domain: 'HR',
    priority: 'P4',
    status: 'To Do',
    elapsedTime: '0 hrs 10 mins',
    assignedTo: 'bob.martin@company.com',
    slA_Breach: 'NO',
    rootcause: 'Incremental watermark mismatch',
    adoTicketNo: 'ADO-5504',
    ticketType: 0,
    duration: '00:00:00'
  },
  {
    ticketId: 'TKT-1005',
    pipelineName: 'ETL_Inventory_Refresh',
    pipelineType: 'ADF',
    domain: 'Supply Chain',
    priority: 'P1',
    status: 'CRITICAL',
    elapsedTime: '3 hrs 5 mins',
    assignedTo: 'charlie.kumar@company.com',
    slA_Breach: 'YES',
    rootcause: 'Partition skew causing OOM in Spark cluster',
    adoTicketNo: 'ADO-5505',
    ticketType: 1,
    duration: '00:00:00'
  },
  {
    ticketId: 'TKT-1006',
    pipelineName: 'Report_Customer360',
    pipelineType: 'PowerBI',
    domain: 'Customer',
    priority: 'P2',
    status: 'IN PROGRESS',
    elapsedTime: '1 hrs 0 mins',
    assignedTo: 'diana.lee@company.com',
    slA_Breach: 'NO',
    rootcause: 'Data refresh token expired for linked service',
    adoTicketNo: 'ADO-5506',
    ticketType: 0,
    duration: '00:00:00'
  },
];

/* ─── 2. ReceiveMetrics (MetricsData) ────────────────────────────────── */

export const sampleObserverJobs: Job[] = [
  { id: 1, jobName: 'ETL_Sales_Daily', status: 'QUEUED' },
  { id: 2, jobName: 'DQ_Finance_Check', status: 'INPROGRESS' },
  { id: 3, jobName: 'Ingest_Marketing_Events', status: 'COMPLETED' },
  { id: 4, jobName: 'Sync_HR_Records', status: 'QUEUED' },
  { id: 5, jobName: 'ETL_Inventory_Refresh', status: 'INPROGRESS' },
  { id: 6, jobName: 'Report_Customer360', status: 'VALIDATING' },
];

export const sampleRcaJobs: Job[] = [
  { id: 101, jobName: 'ETL_Sales_Daily', status: 'QUEUED' },
  { id: 102, jobName: 'DQ_Finance_Check', status: 'INPROGRESS' },
  { id: 103, jobName: 'Ingest_Marketing_Events', status: 'QUEUED' },
];

export const sampleDecisionJobs: Job[] = [
  { id: 201, jobName: 'ETL_Sales_Daily', status: 'INPROGRESS' },
  { id: 202, jobName: 'DQ_Finance_Check', status: 'QUEUED' },
];

export const sampleDqJobs: Job[] = [
  { id: 301, jobName: 'DQ_Finance_Check', status: 'QUEUED' },
  { id: 302, jobName: 'DQ_Compliance_Run', status: 'INPROGRESS' },
  { id: 303, jobName: 'DQ_NullCheck_Sales', status: 'PASSED' },
  { id: 304, jobName: 'DQ_Schema_Validation', status: 'FAILED' },
];

export const sampleSelfHealingJobs: Job[] = [
  { id: 401, jobName: 'Heal_ETL_Sales_Daily', status: 'HEALING' },
  { id: 402, jobName: 'Heal_Ingest_Marketing', status: 'HEALED' },
  { id: 403, jobName: 'Heal_Sync_HR_Records', status: 'AUTO_HEAL_FAILED' },
  { id: 404, jobName: 'Heal_Inventory_Refresh', status: 'QUEUED' },
];

export const sampleTicketChartData: TicketChartData[] = [
  { name: 'P1', y: 2 },
  { name: 'P2', y: 2 },
  { name: 'P3', y: 1 },
  { name: 'P4', y: 1 },
];

export const sampleTrendData: TrendData = {
  categories: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
  series: [
    { name: 'P1', data: [3, 2, 4, 1, 5, 2, 3] },
    { name: 'P2', data: [5, 4, 6, 3, 7, 4, 5] },
    { name: 'P3', data: [8, 7, 9, 6, 10, 8, 7] },
    { name: 'P4', data: [2, 3, 1, 4, 2, 3, 2] },
  ],
};

export const samplePipelineRunSummary: PipelineRunSummary[] = [
  { totalPipelineRuns: 25 },
];

export const sampleMetricsData: MetricsData = {
  observerJobs: sampleObserverJobs,
  rcaJobs: sampleRcaJobs,
  decisionJobs: sampleDecisionJobs,
  dqJobs: sampleDqJobs,
  selfHealingJobs: sampleSelfHealingJobs,
  ticketResult: sampleTicketChartData,
  last7DaysTrend: sampleTrendData,
  pipelineRunSummary: samplePipelineRunSummary,
};

/* ─── 3. ReceiveLiveFeed (LiveFeedMessage) ───────────────────────────── */

export const sampleLiveFeedMessages: LiveFeedMessage[] = [
  {
    agentName: 'Observer',
    name: 'ETL_Sales_Daily',
    status: 'QUEUED',
    createdTime: new Date(Date.now() - 30_000).toISOString(),       // 30 s ago
  },
  {
    agentName: 'Observer',
    name: 'DQ_Finance_Check',
    status: 'INPROGRESS',
    createdTime: new Date(Date.now() - 120_000).toISOString(),      // 2 min ago
  },
  {
    agentName: 'RCA',
    name: 'ETL_Sales_Daily',
    status: 'COMPLETED',
    createdTime: new Date(Date.now() - 300_000).toISOString(),      // 5 min ago
  },
  {
    agentName: 'Decision',
    name: 'DQ_Finance_Check',
    status: 'SENT_TO_DQ',
    createdTime: new Date(Date.now() - 600_000).toISOString(),      // 10 min ago
  },
  {
    agentName: 'Healing',
    name: 'Heal_ETL_Sales_Daily',
    status: 'SENT_TO_SELFHEALING',
    createdTime: new Date(Date.now() - 900_000).toISOString(),      // 15 min ago
  },
  {
    agentName: 'Quality',
    name: 'DQ_Compliance_Run',
    status: 'TICKET_CREATED',
    createdTime: new Date(Date.now() - 1_800_000).toISOString(),    // 30 min ago
  },
  {
    agentName: 'RCA',
    name: 'Ingest_Marketing_Events',
    status: 'SENT_TO_DECISION',
    createdTime: new Date(Date.now() - 3_600_000).toISOString(),    // 1 hr ago
  },
  {
    agentName: 'Decision',
    name: 'ETL_Sales_Daily',
    status: 'SENT_TO_HUMAN',
    createdTime: new Date(Date.now() - 5_400_000).toISOString(),    // 1.5 hr ago
  },
];

/* ─── Pre-transformed samples (after useSignalR processes the raw data) ─ */

/** What `transformTicketData(sampleTicketRawData)` would produce. */
export const sampleTransformedTickets: Ticket[] = [
  {
    id: 'TKT-1001',
    name: 'ETL_Sales_Daily',
    desc: 'ETL_Sales_Daily pipeline alert triggered. Investigation in progress.',
    prio: 'P1',
    status: 'CRITICAL',
    age: '2h 15m',
    ageCls: 'crit',
    domain: 'Sales',
    source: 'ADF',
    owner: 'John',
    pipeline: 'ETL_Sales_Daily',
    sla: 'BREACHED',
    rcaCause: 'Source database timeout during extraction phase',
    adoTicketId: 'ADO-5501',
    slABreach: 'YES',
    ticketType: 1,
  },
  {
    id: 'TKT-1002',
    name: 'DQ_Finance_Check',
    desc: 'DQ_Finance_Check pipeline alert triggered. Investigation in progress.',
    prio: 'P2',
    status: 'IN PROGRESS',
    age: '1h 30m',
    ageCls: 'warn',
    domain: 'Finance',
    source: 'Databricks',
    owner: 'Jane',
    pipeline: 'DQ_Finance_Check',
    sla: 'OK',
    rcaCause: 'Schema drift detected in upstream table',
    adoTicketId: 'ADO-5502',
    slABreach: 'NO',
    ticketType: 0,
  },
  {
    id: 'TKT-1003',
    name: 'Ingest_Marketing_Events',
    desc: 'Ingest_Marketing_Events pipeline alert triggered. Investigation in progress.',
    prio: 'P3',
    status: 'PENDING',
    age: '0h 45m',
    ageCls: 'ok',
    domain: 'Marketing',
    source: 'ADF',
    owner: 'Alice',
    pipeline: 'Ingest_Marketing_Events',
    sla: 'OK',
    rcaCause: 'Delayed API response from third-party provider',
    adoTicketId: 'ADO-5503',
    slABreach: 'NO',
    ticketType: 0,
  },
  {
    id: 'TKT-1004',
    name: 'Sync_HR_Records',
    desc: 'Sync_HR_Records pipeline alert triggered. Investigation in progress.',
    prio: 'P4',
    status: 'OPEN',
    age: '0h 10m',
    ageCls: 'ok',
    domain: 'HR',
    source: 'Synapse',
    owner: 'Bob',
    pipeline: 'Sync_HR_Records',
    sla: 'OK',
    rcaCause: 'Incremental watermark mismatch',
    adoTicketId: 'ADO-5504',
    slABreach: 'NO',
    ticketType: 0,
  },
  {
    id: 'TKT-1005',
    name: 'ETL_Inventory_Refresh',
    desc: 'ETL_Inventory_Refresh pipeline alert triggered. Investigation in progress.',
    prio: 'P1',
    status: 'CRITICAL',
    age: '3h 5m',
    ageCls: 'crit',
    domain: 'Supply Chain',
    source: 'ADF',
    owner: 'Charlie',
    pipeline: 'ETL_Inventory_Refresh',
    sla: 'BREACHED',
    rcaCause: 'Partition skew causing OOM in Spark cluster',
    adoTicketId: 'ADO-5505',
    slABreach: 'YES',
    ticketType: 1,
  },
  {
    id: 'TKT-1006',
    name: 'Report_Customer360',
    desc: 'Report_Customer360 pipeline alert triggered. Investigation in progress.',
    prio: 'P2',
    status: 'IN PROGRESS',
    age: '1h 0m',
    ageCls: 'warn',
    domain: 'Customer',
    source: 'PowerBI',
    owner: 'Diana',
    pipeline: 'Report_Customer360',
    sla: 'OK',
    rcaCause: 'Data refresh token expired for linked service',
    adoTicketId: 'ADO-5506',
    slABreach: 'NO',
    ticketType: 0,
  },
];

/** Pre-formatted LiveFeedItem[] (what ends up in `state.liveData`). */
export const sampleLiveFeedItems: LiveFeedItem[] = [
  { name: 'ETL_Sales_Daily', badge: 'b-pending', label: 'QUEUED', dot: 'dot-warn', time: 'time-not' },
  { name: 'DQ_Finance_Check', badge: 'b-inprogress', label: 'IN PROGRESS', dot: 'dot-active', time: 'time-not' },
  { name: 'ETL_Sales_Daily', badge: 'b-inprogress', label: 'TICKET CREATED', dot: 'dot-active', time: 'time-not' },
  { name: 'DQ_Finance_Check', badge: 'b-review', label: 'SENT TO DQ', dot: 'dot-warn', time: 'time-not' },
  { name: 'Heal_ETL_Sales_Daily', badge: 'b-review', label: 'SENT TO SELF-HEALING', dot: 'dot-warn', time: 'time-not' },
  { name: 'DQ_Compliance_Run', badge: 'b-inprogress', label: 'TICKET CREATED', dot: 'dot-active', time: 'time-not' },
];

/** Chart data with colours applied via COLOR_MAP. */
export const sampleFormattedChartData: TicketChartData[] = [
  { name: 'P1', y: 2, color: '#F43F5E' },
  { name: 'P2', y: 2, color: '#F5A524' },
  { name: 'P3', y: 1, color: '#4F8EF7' },
  { name: 'P4', y: 1, color: '#10D9A0' },
];

/** Dashboard data after `splitByStatus` / `splitByStatusForHealing`. */
export const sampleDashboardData: DashboardData = {
  observer: {
    queued: [
      { id: 1, jobName: 'ETL_Sales_Daily', status: 'QUEUED' },
      { id: 4, jobName: 'Sync_HR_Records', status: 'QUEUED' },
    ],
    inProgress: [
      { id: 2, jobName: 'DQ_Finance_Check', status: 'INPROGRESS' },
      { id: 5, jobName: 'ETL_Inventory_Refresh', status: 'INPROGRESS' },
      { id: 6, jobName: 'Report_Customer360', status: 'VALIDATING' },
    ],
  },
  rca: {
    queued: [
      { id: 101, jobName: 'ETL_Sales_Daily', status: 'QUEUED' },
      { id: 103, jobName: 'Ingest_Marketing_Events', status: 'QUEUED' },
    ],
    inProgress: [
      { id: 102, jobName: 'DQ_Finance_Check', status: 'INPROGRESS' },
    ],
  },
  decision: {
    queued: [
      { id: 202, jobName: 'DQ_Finance_Check', status: 'QUEUED' },
    ],
    inProgress: [
      { id: 201, jobName: 'ETL_Sales_Daily', status: 'INPROGRESS' },
    ],
  },
  quality: {
    queued: [
      { id: 301, jobName: 'DQ_Finance_Check', status: 'QUEUED' },
    ],
    inProgress: [
      { id: 302, jobName: 'DQ_Compliance_Run', status: 'INPROGRESS' },
    ],
    successorfailed: [
      { id: 304, jobName: 'DQ_Schema_Validation', status: 'FAILED' },
      { id: 303, jobName: 'DQ_NullCheck_Sales', status: 'PASSED' },
    ],
  },
  healing: {
    queued: [
      { id: 404, jobName: 'Heal_Inventory_Refresh', status: 'QUEUED' },
    ],
    inProgress: [
      { id: 401, jobName: 'Heal_ETL_Sales_Daily', status: 'HEALING' },
    ],
    successorfailed: [
      { id: 403, jobName: 'Heal_Sync_HR_Records', status: 'AUTO_HEAL_FAILED' },
      { id: 402, jobName: 'Heal_Ingest_Marketing', status: 'HEALED' },
    ],
  },
};
