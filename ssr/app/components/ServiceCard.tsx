'use client'; // This makes it a CLIENT component

import { useState } from 'react';
import styles from '../ServiceStatus.module.css';

type Service = {
  id: number;
  name: string;
  status: string;
};

export default function ServiceCard({ service }: { service: Service }) {
  const [expanded, setExpanded] = useState(false);

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'online': return '#4caf50';
      case 'degraded': return '#ff9800';
      case 'offline': return '#f44336';
      case 'maintenance': return '#2196f3';
      default: return '#9e9e9e';
    }
  };

  return (
    <div 
      className={styles.serviceCard}
      onClick={() => setExpanded(!expanded)} // Client-side interactivity!
      style={{ cursor: 'pointer' }}
    >
      <div className={styles.serviceInfo}>
        <span
          className={styles.statusDot}
          style={{ backgroundColor: getStatusColor(service.status) }}
        ></span>
        <h3 className={styles.serviceName}>{service.name}</h3>
      </div>
      <span className={`${styles.statusBadge} ${styles[`status${service.status.charAt(0).toUpperCase() + service.status.slice(1)}`]}`}>
        {service.status}
      </span>
      
      {expanded && (
        <div style={{ marginTop: '10px', fontSize: '12px', color: '#666' }}>
          Service ID: {service.id} | Status: {service.status}
        </div>
      )}
    </div>
  );
}