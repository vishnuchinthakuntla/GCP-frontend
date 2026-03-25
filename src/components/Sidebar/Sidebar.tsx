import type { AgentId } from '../../types';
import './Sidebar.css';
import {
    LayoutDashboard,
    Eye,
    Search,
    Brain,
    Wrench,
    CheckCircle,
    MessageSquare,
    Shield
} from 'lucide-react';
interface SidebarProps {
    open: boolean;
    onShowAgent: (id: AgentId) => void;
    onShowOverview: () => void;
}

export default function Sidebar({ open, onShowAgent, onShowOverview }: SidebarProps) {
    return (
        <aside className={`sidebar${open ? ' open' : ''}`}>
            <a href="#" onClick={(e) => { e.preventDefault(); onShowOverview(); }}>
                <LayoutDashboard className="icon overview" size={18} /> Overview
            </a>

            <div className="sidebar-section" style={{ marginTop: 12 }}>Agents</div>

            <a href="#" onClick={(e) => { e.preventDefault(); onShowAgent('observer'); }}>
                <Eye className="icon observer" size={18} /> Observer
            </a>

            <a href="#" onClick={(e) => { e.preventDefault(); onShowAgent('rca'); }}>
                <Search  className="icon rca" size={18} /> RCA
            </a>

            <a href="#" onClick={(e) => { e.preventDefault(); onShowAgent('decision'); }}>
                <Brain className="icon decision" size={18} /> Decision
            </a>

            <a href="#" onClick={(e) => { e.preventDefault(); onShowAgent('healing'); }}>
                <Wrench className="icon healing" size={18} /> Self-Healing
            </a>

            <a href="#" onClick={(e) => { e.preventDefault(); onShowAgent('quality'); }}>
                <CheckCircle  className="icon quality" size={18} /> Data Quality
            </a>

            <a href="#" onClick={(e) => { e.preventDefault(); onShowAgent('selfservice'); }}>
                <MessageSquare  className="icon selfservice" size={18} /> Self-Service
            </a>

            <a href="#" onClick={(e) => { e.preventDefault(); onShowAgent('governance'); }}>
                <Shield className="icon governance" size={18} /> Governance
            </a>
        </aside>
    );
}
