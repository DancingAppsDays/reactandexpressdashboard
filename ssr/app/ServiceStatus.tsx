import styles from './ServiceStatus.module.css';
import ServiceCard from './components/ServiceCard';

type Service = {
  id: number;
  name: string;
  status: string;
};

async function getServices(): Promise<Service[]> {
  const res = await fetch('http://localhost:3000/api/services', { cache: "no-store" });
  if (!res.ok) throw new Error("Failed to fetch services");
  const data = await res.json();
  return data.services;
}



export default async function ServiceStatus() {
  let services: Service[] = [];
  try {
    services = await getServices();
  } catch (error) {
    return (
      <div className="service-status-container">
        <div className="error">Failed to fetch service status. Please try again later.</div>
      </div>
    );
  }
function getStatusColor(status: string): string {
  switch (status) {
    case 'online':
      return '#4caf50';
    case 'degraded':
      return '#ff9800';
    case 'offline':
      return '#f44336';
    case 'maintenance':
      return '#2196f3';
    default:
      return '#9e9e9e';
  }
}
  


  return (
    <div className={styles.serviceStatusContainer}>
      <header className={styles.statusHeader}>
        <h1 className={styles.statusHeaderH1}>Service Status Dashboard (SSR)</h1>
        <p className={styles.lastUpdated}>Data fetched on server</p>
      </header>

      <div className={styles.servicesList}>
        {services.map((service) => (
                    <ServiceCard key={service.id} service={service} />
/*
          <div key={service.id} className={styles.serviceCard}>
            <div className={styles.serviceInfo}>


              <span
                className={styles.statusDot}
                style={{
                  backgroundColor: getStatusColor(service.status),
                }}
              ></span>
              <h3 className={styles.serviceName}>{service.name}</h3>
            </div>
            <span className={`${styles.statusBadge} ${styles[`status${service.status.charAt(0).toUpperCase() + service.status.slice(1)}`]}`}>
              {service.status}
            </span>
          </div>*/
        ))}
      </div>
    </div>
  );
}