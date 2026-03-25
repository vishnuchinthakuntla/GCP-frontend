import { useEffect, useRef, useState } from 'react';
import * as signalR from '@microsoft/signalr';
import type { DashboardData, Ticket, TicketRaw, LiveFeedItem, LiveFeedMessage, MetricsData, TicketChartData, TrendData, PipelineRunSummary } from '../types';
import { SIGNALR_URL, STATUS_MAP, COLOR_MAP } from '../constants';
import { splitByStatus, splitByStatusForHealing, transformTicketData, getRelativeTime } from '../utils';
import {
    sampleTransformedTickets,
    sampleDashboardData,
    sampleFormattedChartData,
    sampleTrendData,
    sampleLiveFeedItems,
    sampleTicketRawData
} from '../samples';

interface PipelineInfo {
    total: number;
    completed: number;
    remaining: number;
    percentage: number;
}

export interface SignalRState {
    dashboardData: DashboardData;
    tickets: Ticket[];
    ticketChartData: TicketChartData[];
    trendData: TrendData | null;
    pipelineInfo: PipelineInfo;
    liveData: Record<string, LiveFeedItem[]>;
    tickerTickets: TicketRaw[];
    lastRefresh: string;
    p1Count: number;
    p2Count: number;
    p3Count: number;
    p4Count: number;
    slaCount: number;
    humanCount: number;
    observerCount: number;
    rcaCount: number;
    decisionCount: number;
    healingCount: number;
    qualityCount: number;
}

const initialDashboard: DashboardData = {
    observer: { queued: [], inProgress: [] },
    rca: { queued: [], inProgress: [] },
    decision: { queued: [], inProgress: [] },
    quality: { queued: [], inProgress: [], successorfailed: [] },
    healing: { queued: [], inProgress: [], successorfailed: [] },
};

export function useSignalR() {
    const [state, setState] = useState<SignalRState>({
        dashboardData: sampleDashboardData,
        tickets: sampleTransformedTickets,
        ticketChartData: sampleFormattedChartData,
        trendData: sampleTrendData,
        pipelineInfo: {
            total: 25,
            completed: 10,
            remaining: 15,
            percentage: 40
        },
        liveData: {
            observer: sampleLiveFeedItems,
            rca: [], decision: [], healing: [], quality: []
        },
        tickerTickets: sampleTicketRawData,
        lastRefresh: '',
        p1Count: 0, p2Count: 0, p3Count: 0, p4Count: 0,
        slaCount: 0, humanCount: 0,
        observerCount: 0, rcaCount: 0, decisionCount: 0, healingCount: 0, qualityCount: 0,
    });



    const processedItems = useRef(new Set<string>());
    const connectionRef = useRef<signalR.HubConnection | null>(null);

    useEffect(() => {
        const connection = new signalR.HubConnectionBuilder()
            .withUrl(SIGNALR_URL)
            .withAutomaticReconnect()
            .build();

        connectionRef.current = connection;

        connection.on('ReceiveTickerData', (data: TicketRaw[]) => {
            const transformed = transformTicketData(data);
            const slaCount = data.filter((item) => item.slA_Breach === 'YES').length;
            const humanCount = data.filter((item) => item.ticketType === 1).length;
            const tickerTickets = data.filter((d) => ['P1', 'P2'].includes(d.priority));

            setState((prev) => ({
                ...prev,
                tickets: transformed,
                slaCount,
                humanCount,
                tickerTickets,
            }));
        });

        connection.on('ReceiveMetrics', (data: MetricsData) => {
            const observer = splitByStatus(data.observerJobs || []);
            const rca = splitByStatus(data.rcaJobs || []);
            const decision = splitByStatus(data.decisionJobs || []);
            const quality = splitByStatusForHealing(data.dqJobs || []);
            const healing = splitByStatusForHealing(data.selfHealingJobs || []);

            const formattedChartData = (data.ticketResult || []).map((item) => ({
                ...item,
                color: COLOR_MAP[item.name.toUpperCase()] || '#CCCCCC',
            }));

            const completedPipelineRuns = (data.observerJobs || [])
                .filter((o) => o.status && !['HEALED', 'AUTO_HEAL_FAILED'].includes(o.status.toUpperCase()))
                .length;

            const totalPipeline = data.pipelineRunSummary?.[0]?.totalPipelineRuns || 0;
            const remaining = totalPipeline - completedPipelineRuns;
            const percentage = totalPipeline > 0 ? Math.floor((completedPipelineRuns / totalPipeline) * 100) : 0;

            const p1 = formattedChartData.find((d) => d.name.toUpperCase() === 'P1')?.y || 0;
            const p2 = formattedChartData.find((d) => d.name.toUpperCase() === 'P2')?.y || 0;
            const p3 = formattedChartData.find((d) => d.name.toUpperCase() === 'P3')?.y || 0;
            const p4 = formattedChartData.find((d) => d.name.toUpperCase() === 'P4')?.y || 0;

            const lastRefresh = new Date().toLocaleString(undefined, {
                year: 'numeric', month: 'long', day: 'numeric',
                hour: 'numeric', minute: '2-digit', second: '2-digit',
            });

            setState((prev) => ({
                ...prev,
                dashboardData: { observer, rca, decision, quality, healing },
                ticketChartData: formattedChartData,
                trendData: data.last7DaysTrend || null,
                pipelineInfo: { total: totalPipeline, completed: completedPipelineRuns, remaining, percentage },
                lastRefresh,
                p1Count: p1, p2Count: p2, p3Count: p3, p4Count: p4,
                observerCount: completedPipelineRuns,
                rcaCount: (data.rcaJobs || []).length,
                decisionCount: (data.decisionJobs || []).length,
                healingCount: (data.selfHealingJobs || []).length,
                qualityCount: (data.dqJobs || []).length,
            }));
        });

        connection.on('ReceiveLiveFeed', (data: string | LiveFeedMessage) => {
            const msg: LiveFeedMessage = typeof data === 'string' ? JSON.parse(data) : data;
            const agentKey = msg.agentName.toLowerCase();
            const uniqueKey = `${msg.name}_${msg.status}`;

            if (processedItems.current.has(uniqueKey)) return;
            processedItems.current.add(uniqueKey);

            const mappedStatus = STATUS_MAP[msg.status] || { badge: 'b-default', label: msg.status, dot: 'dot-default' };
            const formattedItem: LiveFeedItem = {
                name: msg.name,
                badge: mappedStatus.badge,
                label: mappedStatus.label,
                dot: mappedStatus.dot,
                time: getRelativeTime(msg.createdTime),
            };

            setState((prev) => {
                const prevList = prev.liveData[agentKey] || [];
                const filtered = prevList.filter((x) => x.name !== msg.name);
                return {
                    ...prev,
                    liveData: { ...prev.liveData, [agentKey]: [formattedItem, ...filtered] },
                };
            });
        });

        connection.start().catch(console.error);

        return () => {
            connection.stop();
        };
    }, []);

    return state;
}
