import React from 'react';
import type { TicketRaw } from '../types';
import { formatElapsedTime } from '../utils';
import './Ticker.css';

interface TickerProps {
    tickerTickets: TicketRaw[];
}

function Ticker({ tickerTickets }: TickerProps) {
    if (!tickerTickets || tickerTickets.length === 0) {
        return (
            <div className="ticker-wrap">
                <div className="ticker-scroll-zone">
                    <div className="ticker-inner">
                        <span className="ticker-event" style={{ paddingLeft: 500, color: '#2563eb' }}>
                            No Open P1/P2 Tickets
                        </span>
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div className="ticker-wrap">
            <div className="ticker-scroll-zone">
                <div className="ticker-inner">
                    {tickerTickets.map((ticket, i) => {
                        const isP1 = ticket.priority === 'P1';
                        const priorityClass = isP1 ? 'p1-event' : 'p2-event';
                        const dotColor = isP1 ? '#f43f5e' : '#f59e0b';
                        const agingClass = ticket.slA_Breach === 'YES' ? 'aging-crit' : 'aging-warn';
                        return (
                            <span key={i} className={`ticker-event ${priorityClass}`}>
                                <span className="dot" style={{ background: dotColor }}></span>
                                <b>{ticket.pipelineName}</b>({ticket.priority})
                                <span className={`aging-badge ${agingClass}`}>
                                    ⏱ {formatElapsedTime(ticket.elapsedTime)}
                                </span>
                                Owner: {ticket.assignedTo ?? 'Unassigned'}
                            </span>
                        );
                    })}
                </div>
            </div>
        </div>
    );
}

export default React.memo(Ticker);
