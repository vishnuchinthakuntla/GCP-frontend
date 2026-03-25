import { useState, useEffect } from 'react';
import './Toast.css';

export default function Toast() {
    const [message, setMessage] = useState('');
    const [visible, setVisible] = useState(false);

    useEffect(() => {
        // Expose globally so child components can call it
        (window as any).showToast = (msg: string) => {
            setMessage(msg);
            setVisible(true);
            setTimeout(() => setVisible(false), 2500);
        };
    }, []);

    return <div className={`toast${visible ? ' show' : ''}`}>{message}</div>;
}
