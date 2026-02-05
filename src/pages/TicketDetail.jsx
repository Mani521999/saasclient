import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import API from '../api';

const TicketDetail = () => {
    const { id } = useParams();
    const [ticket, setTicket] = useState(null);
    const [conversations, setConversations] = useState([]);
    const [hubspotContact, setHubspotContact] = useState(null);

    useEffect(() => {
        const load = async () => {
            try {
                const res = await API.get(`/portal/tickets/${id}`);
                setTicket(res.data.ticket);
                setConversations(res.data.conversations);
                if(res.data.ticket.requester) {
                    const hs = await API.post('/portal/hubspot-check', { email: res.data.ticket.requester.email});
                    if(hs.data.found) setHubspotContact(hs.data.contact);
                }
            } catch(e) { console.error(e); }
        };
        load();
    }, [id]);

    if(!ticket) return <div>Loading...</div>;

    return (
        <div className="container" style={{display:'flex', gap:'20px'}}>
            <div style={{flex:2}}>
                <h2>{ticket.subject}</h2>
                <div dangerouslySetInnerHTML={{__html: ticket.description}} />
                <h3>Conversations</h3>
                {conversations.map(c => <div key={c.id} style={{background:'#eee', margin:'5px', padding:'10px'}} dangerouslySetInnerHTML={{__html: c.body}} />)}
            </div>
            <div style={{flex:1, borderLeft:'2px solid #333', paddingLeft:'10px'}}>
                <h3>HubSpot Info</h3>
                {hubspotContact ? (
                    <div>
                        <p>Name: {hubspotContact.properties.firstname}</p>
                        <p>Stage: {hubspotContact.properties.lifecyclestage}</p>
                    </div>
                ) : <p>No contact found in HubSpot</p>}
            </div>
        </div>
    );
};
export default TicketDetail;