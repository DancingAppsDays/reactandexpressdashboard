import React from 'react';
import PropTypes from 'prop-types';
import './ServiceCard.css';

function ServiceCard({ service }) {
    // Map status to color
    const getStatusColor = (status) => {
        switch (status) {
            case 'online':
                return '#4caf50'; // Green
            case 'degraded':
                return '#ff9800'; // Orange
            case 'offline':
                return '#f44336'; // Red
            case 'maintenance':
                return '#2196f3'; // Blue
            default:
                return '#9e9e9e'; // Gray
        }
    };

    return (
        <div className="service-card">
            <div className="service-info">
                <span
                    className="status-dot"
                    style={{ backgroundColor: getStatusColor(service.status) }}
                ></span>
                <h3 className="service-name">{service.name}</h3>
            </div>
            <span className={`status-badge status-${service.status}`}>
                {service.status}
            </span>
        </div>
    );
}

ServiceCard.propTypes = {
    service: PropTypes.shape({
        id: PropTypes.number.isRequired,
        name: PropTypes.string.isRequired,
        status: PropTypes.string.isRequired,
    }).isRequired,
};

export default ServiceCard;