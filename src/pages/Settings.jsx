import React, { useState } from 'react';
import API from '../api';
import { toast } from 'react-toastify'; // Import toast

const Settings = () => {
    const [formData, setFormData] = useState({ freshdeskDomain: '', freshdeskApiKey: '', hubspotAccessToken: '' });
    
     const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            await API.post('/portal/settings', formData);
            toast.success("Settings Saved.");
        } catch (err) {
            const errorMsg = err.response?.data?.error || err.response?.data?.message || "Failed to update settings";
            toast.error(errorMsg);
        }
    };

    return (
        <div className="container">
            <h2>Integration Settings</h2>
            <form onSubmit={handleSubmit} style={{display:'flex', flexDirection:'column', maxWidth:'400px'}}>
                <label>Freshdesk Domain (e.g. spritle.freshdesk.com)</label>
                <input onChange={(e)=>setFormData({...formData, freshdeskDomain:e.target.value})} required />
                <label>Freshdesk API Key</label>
                <input onChange={(e)=>setFormData({...formData, freshdeskApiKey:e.target.value})} required />
                <label>HubSpot Token (Private App)</label>
                <input onChange={(e)=>setFormData({...formData, hubspotAccessToken:e.target.value})} required />
                <button type="submit">Save Settings</button>
            </form>
        </div>
    );
};
export default Settings;