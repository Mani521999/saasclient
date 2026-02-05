import React, { useEffect, useState } from 'react';
import API from '../api';
import { Link } from 'react-router-dom';

const Dashboard = () => {
    const [tickets, setTickets] = useState([]);
    const [logs, setLogs] = useState([]);

    useEffect(() => {
        fetchTickets();
        fetchLogs();
    }, []);

    const fetchTickets = async () => {
        try {
            const res = await API.get('/portal/tickets');
            setTickets(res.data);
        } catch (err) { console.log('Settings needed'); }
    };
    const fetchLogs = async () => {
        try {
            const res = await API.get('/portal/webhook-logs');
            setLogs(res.data);
        } catch (err) { console.log('Error logs'); }
    };

    return (
        <div className="container">
            <h2>Freshdesk Tickets</h2>
            <table>
                <thead><tr><th>Subject</th><th>Status</th><th>Priority</th><th>Action</th></tr></thead>
                <tbody>
                    {tickets.map(t => (
                        <tr key={t.id}>
                            <td>{t.subject}</td><td>{t.status}</td><td>{t.priority}</td>
                            <td><Link to={`/ticket/${t.id}`}>View</Link></td>
                        </tr>
                    ))}
                </tbody>
            </table>
            {/* <h3>Webhook Logs</h3>
            <div style={{background:'#eef', padding:'10px', height:'150px', overflowY:'scroll'}}>
                {logs.map(log => <div key={log._id}><small>{log.eventType}</small> - {JSON.stringify(log.payload, null,2)}...</div>)}
            </div> */}
            <h3>Webhook Logs (Live Updates)</h3>
<div style={{ 
    background: '#f8f9fa', 
    padding: '15px', 
    height: '400px', 
    overflowY: 'auto', 
    border: '1px solid #ddd', 
    borderRadius: '8px' 
}}>
    {logs.length === 0 ? <p style={{textAlign:'center', color:'#888'}}>No logs yet...</p> : null}
    
    {logs.map(log => {
        // Data safe-a edukarom (Optional Chaining ?. use panni)
        const data = log.payload?.freshdesk_webhook || {};
        const isUpdate = data.triggered_event; 

        return (
            <div key={log._id} style={{ 
                background: 'white', 
                padding: '12px', 
                marginBottom: '10px', 
                borderRadius: '6px', 
                boxShadow: '0 2px 4px rgba(0,0,0,0.05)',
                borderLeft: isUpdate ? '4px solid #ff9800' : '4px solid #4caf50' // Orange for update, Green for new
            }}>
                {/* Header: Time & Event Type */}
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '12px', color: '#666', marginBottom: '5px' }}>
                    <span>📅 {new Date(log.timestamp).toLocaleString()}</span>
                    <strong style={{ color: '#333' }}>{log.eventType}</strong>
                </div>

                {/* Main Content: ID - Subject */}
                <div style={{ fontSize: '15px', fontWeight: 'bold', color: '#2c3e50' }}>
                    #{data.ticket_id || '?'} - {data.ticket_subject || 'No Subject'}
                </div>

                {/* Status & Priority Badge */}
                <div style={{ marginTop: '8px', fontSize: '13px', display: 'flex', gap: '15px' }}>
                    <span style={{ color: '#555' }}>
                        🛠 Status: <strong>{data.ticket_status}</strong>
                    </span>
                    <span style={{ color: '#d32f2f' }}>
                        🔥 Priority: <strong>{data.ticket_priority}</strong>
                    </span>
                    <span style={{ color: '#1976d2' }}>
                        👤 Agent: <strong>{data.ticket_agent_name || 'Unassigned'}</strong>
                    </span>
                </div>

                {/* Specific Change (Triggered Event) */}
                {data.triggered_event && (
                    <div style={{ 
                        marginTop: '8px', 
                        padding: '6px', 
                        background: '#fff3e0', 
                        color: '#e65100', 
                        fontSize: '12px', 
                        borderRadius: '4px',
                        fontFamily: 'monospace'
                    }}>
                        ⚡ Update: {data.triggered_event}
                    </div>
                )}
            </div>
        );
    })}
</div>
        </div>
    );
};
export default Dashboard;