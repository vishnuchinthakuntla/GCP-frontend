import type { AgentId } from '../../types';
import { AGENTS } from '../../constants';
import React from 'react';
import './ScoreGrid.css';
import { Eye, Search, Brain, Wrench, Check, MessageCircle, Shield } from 'lucide-react';

interface ScoreGridProps {
    activeAgent: AgentId | null;
    onShowAgent: (id: AgentId) => void;
    counts: Record<string, number>;
}

const getIcon = {
    'observer': <Eye className="icon observer" size={18} />,
    'rca': <Search className="icon rca" size={18} />,
    'decision': <Brain className="icon decision" size={18} />,
    'healing': <Wrench className="icon healing" size={18} />,
    'quality': <Check className="icon quality" size={18} />,
    'selfservice': <MessageCircle className="icon selfservice" size={18} />,
    'governance': <Shield className="icon governance" size={18} />,
}

function ScoreGrid({ activeAgent, onShowAgent, counts }: ScoreGridProps) {
    return (
        <div className="score-grid">
            {AGENTS.map((agent) => (
                <div
                    key={agent.id}
                    className={`score-card ${agent.cardClass}${activeAgent === agent.id ? ' active' : ''}`}
                    id={`sc-${agent.id}`}
                    onClick={() => agent.id !== 'governance' && onShowAgent(agent.id)}
                >
                    <span className="card-icon">{getIcon[agent.id]}</span>
                    <div className="score-label">{agent.label}</div>
                    <div className="score-value">{counts[agent.id] ?? 0}</div>
                </div>
            ))}
        </div>
    );
}

export default React.memo(ScoreGrid);
