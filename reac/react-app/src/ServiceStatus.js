
import React, { useEffect, useState } from 'react';
import axios from 'axios';
import ServiceCard from './components/ServiceCard';
import './ServiceStatus.css';


function ServiceStatus() {
    const [services, setServices] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchData = async () => {
            try {
                setLoading(true);
                const response = await axios.get('http://localhost:3000/api/services');
                setServices(response.data.services);
                setError(null);
            } catch (err) {
                setError('Failed to fetch service status. Please try again later.');
                console.error('Error fetching services:', err);
            } finally {
                setLoading(false);
            }
        };

        fetchData(); // Initial fetch

        const interval = setInterval(fetchData, 5000); // Refresh every 5 seconds

        return () => clearInterval(interval); // Cleanup on unmount
    }, []);
    if (loading && services.length === 0) {
        return (
            <div className="service-status-container">
                <div className="loading">Loading services...</div>
            </div>
        );
    }

    if (error) {
        return (
            <div className="service-status-container">
                <div className="error">{error}</div>
            </div>
        );
    }

    return (
        <div className="service-status-container">
            <header className="status-header">
                <h1>Service Status Dashboard</h1>
                <p className="last-updated">Auto-refreshes every 5 seconds</p>
            </header>
            <div className="services-list">
                {services.map((service) => (
                    <ServiceCard key={service.id} service={service} />
                ))}
            </div>
        </div>
    );
}

export default ServiceStatus;