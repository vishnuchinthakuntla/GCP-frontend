import React from 'react';
import { getTodayFormatted } from '../utils';
import './PageHeader.css';

interface PageHeaderProps {
    p1Count: number; p2Count: number; p3Count: number; p4Count: number;
    slaCount: number; humanCount: number;
    pipelineTotal: number; pipelineCompleted: number; pipelineRemaining: number; pipelinePercentage: number;
    onFilterTickets: (filter: string) => void;
}

function PageHeader({
    p1Count, p2Count, p3Count, p4Count, slaCount, humanCount,
    pipelineTotal, pipelineCompleted, pipelineRemaining, pipelinePercentage,
    onFilterTickets,
}: PageHeaderProps) {
    return (
        <div className="page-header">
            <div className="page-header-left">
                <div className="ticker-counts">
                    <span className="ticker-counts-label">TICKETS</span>
                    <div className="p-pill p1-pill" title="P1 - Critical" onClick={() => onFilterTickets('P1')}>
                        <span className="p-label">P1</span><span className="p-count">{p1Count}</span>
                    </div>
                    <div className="p-pill p2-pill" title="P2 - High" onClick={() => onFilterTickets('P2')}>
                        <span className="p-label">P2</span><span className="p-count">{p2Count}</span>
                    </div>
                    <div className="p-pill p3-pill" title="P3 - Medium" onClick={() => onFilterTickets('P3')}>
                        <span className="p-label">P3</span><span className="p-count">{p3Count}</span>
                    </div>
                    <div className="p-pill p4-pill" title="P4 - Low" onClick={() => onFilterTickets('P4')}>
                        <span className="p-label">P4</span><span className="p-count">{p4Count}</span>
                    </div>
                    <div className={`p-pill sla-pill${slaCount > 0 ? ' sla-breach' : ''}`} title="SLA Breach" onClick={() => onFilterTickets('SLA')}>
                        <span className="p-label">SLA BREACH</span><span className="p-count">{slaCount}</span>
                    </div>
                    <div className="p-pill p1-human" title="Human" onClick={() => onFilterTickets('HUMAN')}>
                        <span className="p-label">HUMAN</span><span className="p-count">{humanCount}</span>
                    </div>
                </div>
            </div>
            <div className="ph-pipeline">
                <div className="ph-pl-title">
                    <div style={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
                        <div>{getTodayFormatted()}</div>
                        <div>Pipeline Run Summary</div>
                    </div>
                    <div className="ph-pl-sep"></div>
                    <div className="ph-pl-cards">
                        <div className="ph-pl-card ph-pl-done">
                            <div className="ph-pl-val">{pipelineCompleted}</div>
                            <div className="ph-pl-lbl">COMPLETED</div>
                        </div>
                        <div className="ph-pl-sep"></div>
                        <div className="ph-pl-card ph-pl-total">
                            <div className="ph-pl-val">{pipelineTotal}</div>
                            <div className="ph-pl-lbl">TOTAL</div>
                        </div>
                        <div className="ph-pl-sep"></div>
                        <div className="ph-pl-card ph-pl-rem">
                            <div className="ph-pl-val">{pipelineRemaining}</div>
                            <div className="ph-pl-lbl">REMAINING</div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default React.memo(PageHeader);
