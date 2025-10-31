'use client'; // This makes it a CLIENT component

import styles from '../ServiceStatus.module.css';

type Service = {
  id: number;
  name: string;
  status: string;
};

//TODO support interactivity
export default function ServiceCard({ service }: { service: Service }) {
  const getStatusClass = (status: string) => {
    const normalized = status.charAt(0).toUpperCase() + status.slice(1);
    return styles[`status${normalized}`];
  };

  return (
    <div className={styles.serviceCard}>
      <div className={styles.serviceInfo}>
        <h3 className={styles.serviceName}>{service.name}</h3>
      </div>
      <span className={`${styles.statusBadge} ${getStatusClass(service.status)}`}>
        {service.status}
      </span>
    </div>
  );
}