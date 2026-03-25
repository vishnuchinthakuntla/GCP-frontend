import { useEffect, useState } from 'react';
import { getUsername } from '../../utils';
import Covalense_Global_logo from '../../assets/Covalense_Global_logo.svg';
import './Navbar.css';
interface TopNavProps {
    sidebarOpen: boolean;
    onToggleSidebar: () => void;
    lastRefresh: string;
}

export default function TopNav({ sidebarOpen, onToggleSidebar, lastRefresh }: TopNavProps) {
    const [userName, setUserName] = useState('');

    useEffect(() => {
        (async () => {
            if (location.hostname !== 'localhost') {
                try {
                    const response = await fetch('/.auth/me');
                    const data = await response.json();
                    setUserName(getUsername(data[0].user_id));
                } catch {
                    setUserName('User');
                }
            } else {
                setUserName(getUsername('first.last'));
            }
        })();
    }, []);

    return (
        <nav className="topnav">
            <div className={`hamburger${sidebarOpen ? ' active' : ''}`} onClick={onToggleSidebar}>
                <div className="bar"></div>
                <div className="bar"></div>
                <div className="bar"></div>
            </div>
            <div style={{ padding: '2px 4px 0 0', display: 'flex', alignItems: 'center' }}>
                <img
                    height="40"
                    src={Covalense_Global_logo}
                    style={{ filter: 'brightness(0) invert(1)', opacity: 0.92, width: "115px" }}
                    alt="Logo"
                />
            </div>
            <div className="page-title-main">
                <div className="page-title">AUREUS UNITY COMMAND CENTRE</div>
                <div className="page-subtitle">
                    Real-time intelligence · 7 agents · Last refresh: <span>{lastRefresh}</span>
                </div>
            </div>
            <div className="nav-pill">
                <span style={{ color: '#ffffff' }}>
                    Welcome, <span style={{ color: '#ffffff' }}>{userName}</span>
                </span>
                <div className="page-header-meta">
                    <span className="meta-chip meta-chip-blue">7 AGENTS</span>
                    <span className="meta-chip meta-chip-green">● LIVE</span>
                </div>
            </div>
        </nav>
    );
}
