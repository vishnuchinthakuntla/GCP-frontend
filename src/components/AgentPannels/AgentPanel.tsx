import type { Job, AgentId, LiveFeedItem } from '../../types';
import { toTitleCase } from '../../utils';
import { AGENTS } from '../../constants';
import './AgentPanels.css';

interface AgentPanelProps {
    agentId: AgentId;
    visible: boolean;
    onClose: () => void;
    queued: Job[];
    inProgress: Job[];
    successorfailed?: Job[];
    liveData: LiveFeedItem[];
}

function EmptyState({ type }: { type: 'queue' | 'agent' | 'feed' }) {
    if (type === 'queue') return (
        <div className="empty-state"><div className="empty-emoji">📭</div>
            <div className="empty-title">Queue is Empty</div>
            <div className="empty-sub">Everything is running smoothly.</div></div>
    );
    if (type === 'agent') return (
        <div className="empty-state"><div className="empty-emoji">🤖</div>
            <div className="empty-title">Agent is standing by</div>
            <div className="empty-sub">No active tasks at the moment.</div></div>
    );
    return (
        <div className="empty-state"><div className="empty-emoji">📡</div>
            <div className="empty-title">No Live Feed Available</div>
            <div className="empty-sub">The agent has not reported any recent activity.</div></div>
    );
}

function JobList({ jobs, agent }: { jobs: Job[]; agent: string }) {
    if (jobs.length === 0) return <EmptyState type="queue" />;
    return (
        <>
            {jobs.map((job, i) => (
                <div key={i} className="feed-item">
                    <div className="feed-name">{job.jobName || job.JobName}</div>
                    <div className="feed-meta">
                        <span className="badge b-queued">{job.status}</span>
                        <span className="feed-time">{toTitleCase(agent)}Id: {job.id || job.Id}</span>
                    </div>
                </div>
            ))}
        </>
    );
}

function LiveFeedList({ items }: { items: LiveFeedItem[] }) {
    if (items.length === 0) return <EmptyState type="feed" />;
    return (
        <>
            {items.slice(0, 5).map((item, i) => (
                <div key={i} className="feed-item">
                    <div className="feed-name">
                        <span className={`feed-live-dot ${item.dot}`}></span>
                        <span>{item.name}</span>
                    </div>
                    <div className="feed-meta">
                        <span className={`badge ${item.badge}`}>{item.label}</span>
                        <span className="feed-time">{item.time}</span>
                    </div>
                </div>
            ))}
        </>
    );
}

export default function AgentPanel({ agentId, visible, onClose, queued, inProgress, successorfailed, liveData }: AgentPanelProps) {
    const config = AGENTS.find((a) => a.id === agentId);
    if (!config) return null;

    const isHealingOrQuality = agentId === 'healing' || agentId === 'quality';
    const healedCount = successorfailed?.filter((j) => j.status?.toUpperCase() === 'HEALED' || j.status?.toUpperCase() === 'PASSED').length || 0;
    const failedCount = successorfailed?.filter((j) => j.status?.toUpperCase() === 'AUTO_HEAL_FAILED' || j.status?.toUpperCase() === 'FAILED').length || 0;

    const col2Label = agentId === 'healing' ? 'Healing' : agentId === 'quality' ? 'Validating' : 'In Progress';
    const col1Label = agentId === 'quality' ? 'Flagged' : 'Queued';
    const col3Label = isHealingOrQuality
        ? `${agentId === 'healing' ? 'Healed' : 'Passed'}(${healedCount}) / Failed(${failedCount})`
        : 'Live Feed';

    return (
        <div
            className={`agent-panel ${config.cardClass}${visible ? ' visible' : ''}`}
            style={{ display: visible ? 'block' : 'none' }}
        >
            <div className="panel-header">
                <span style={{ fontSize: 22 }}>{config.icon}</span>
                <div className="panel-title">{config.label}</div>
                <span className="panel-badge">{config.badge}</span>
                <div className="panel-close" onClick={onClose}>✕</div>
            </div>
            <div className="panel-grid">
                <div className="panel-col">
                    <div className="col-header">
                        <h3>{col1Label}</h3>
                        <span className="col-count">{queued.length}</span>
                    </div>
                    <div className="col-body">
                        <JobList jobs={queued} agent="alert" />
                    </div>
                </div>
                <div className="panel-col">
                    <div className="col-header">
                        <h3>{col2Label}</h3>
                        <span className="col-count">{inProgress.length}</span>
                    </div>
                    <div className="col-body">
                        {inProgress.length === 0 ? <EmptyState type="agent" /> : <JobList jobs={inProgress} agent={agentId} />}
                    </div>
                </div>
                <div className="panel-col">
                    <div className="col-header">
                        <h3>{col3Label}</h3>
                        <span className="col-count">{isHealingOrQuality ? (successorfailed?.length || 0) : liveData.length}</span>
                    </div>
                    <div className="col-body">
                        {isHealingOrQuality
                            ? (successorfailed && successorfailed.length > 0
                                ? <JobList jobs={successorfailed} agent={agentId} />
                                : <EmptyState type="agent" />)
                            : <LiveFeedList items={liveData} />}
                    </div>
                </div>
            </div>
        </div>
    );
}
