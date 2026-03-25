import { useState, useCallback, useMemo } from 'react';
import './App.css';

import { useSignalR } from './hooks/useSignalR';
import type { AgentId } from './types';
import TopNav from './components/Navbar/TopNav';
import Sidebar from './components/Sidebar/Sidebar';
import PageHeader from './components/PageHeader';
import Ticker from './components/Ticker';
import ScoreGrid from './components/Agentcards/ScoreGrid';
import AgentPanel from './components/AgentPannels/AgentPanel';
import GovernancePanel from './components/AgentPannels/GovernancePanel';
import SelfServicePanel from './components/AgentPannels/SelfServicePanel';
import TicketsTable from './components/TicketTable/TicketsTable';
import TicketDrawer from './components/TicketTable/TicketDrawer';
import Charts from './components/Charts/Charts';
import Toast from './components/Toast';

function App() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [currentAgent, setCurrentAgent] = useState<AgentId | null>(null);
  const [drawerTicketIdx, setDrawerTicketIdx] = useState<number | null>(null);

  const data = useSignalR();

  const toggleSidebar = useCallback(() => {
    setSidebarOpen((prev) => !prev);
  }, []);

  const showAgent = useCallback((id: AgentId) => {
    setCurrentAgent((prev) => (prev === id ? null : id));
  }, []);

  const closePanel = useCallback(() => {
    setCurrentAgent(null);
  }, []);

  const showOverview = useCallback(() => {
    setCurrentAgent(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleFilterTickets = useCallback(() => {
    setCurrentAgent(null);
  }, []);

  const agentCounts: Record<string, number> = useMemo(() => {
    return {
      observer: data.observerCount,
      rca: data.rcaCount,
      decision: data.decisionCount,
      healing: data.healingCount,
      quality: data.qualityCount,
      selfservice: 0,
      governance: 0,
    }
  }, [data]);

  const dynamicAgents: AgentId[] = ['observer', 'rca', 'decision', 'healing', 'quality'];
  const drawerTicket = drawerTicketIdx !== null ? data.tickets[drawerTicketIdx] : null;

  return (
    <>
      <TopNav sidebarOpen={sidebarOpen} onToggleSidebar={toggleSidebar} lastRefresh={data.lastRefresh} />
      <Sidebar open={sidebarOpen} onShowAgent={showAgent} onShowOverview={showOverview} />

      <div className={`main${sidebarOpen ? ' shifted' : ''}`}>
        <PageHeader
          p1Count={data.p1Count} p2Count={data.p2Count} p3Count={data.p3Count} p4Count={data.p4Count}
          slaCount={data.slaCount} humanCount={data.humanCount}
          pipelineTotal={data.pipelineInfo.total} pipelineCompleted={data.pipelineInfo.completed}
          pipelineRemaining={data.pipelineInfo.remaining} pipelinePercentage={data.pipelineInfo.percentage}
          onFilterTickets={handleFilterTickets}
        />

        <Ticker tickerTickets={data.tickerTickets} />

        <ScoreGrid activeAgent={currentAgent} onShowAgent={showAgent} counts={agentCounts} />

        {/* Dynamic agent panels */}
        {dynamicAgents.map((agentId) => {
          const agentData = data.dashboardData[agentId as keyof typeof data.dashboardData];
          return (
            <AgentPanel
              key={agentId}
              agentId={agentId}
              visible={currentAgent === agentId}
              onClose={closePanel}
              queued={agentData?.queued || []}
              inProgress={agentData?.inProgress || []}
              successorfailed={'successorfailed' in agentData ? agentData.successorfailed : undefined}
              liveData={data.liveData[agentId] || []}
            />
          );
        })}

        {/* Special panels */}
        <SelfServicePanel visible={currentAgent === 'selfservice'} onClose={closePanel} />
        <GovernancePanel visible={currentAgent === 'governance'} onClose={closePanel} />

        <TicketsTable tickets={data.tickets} onOpenDrawer={setDrawerTicketIdx} onFilterTickets={handleFilterTickets} />

        <TicketDrawer ticket={drawerTicket} open={drawerTicketIdx !== null} onClose={() => setDrawerTicketIdx(null)} />

        <Charts ticketChartData={data.ticketChartData} trendData={data.trendData} />
      </div>

      <Toast />
    </>
  );
}

export default App;
