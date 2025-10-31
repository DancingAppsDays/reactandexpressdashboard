import styles from './ServiceStatus.module.css';
import ServiceCard from './components/ServiceCard';

type Service = {
  id: number;
  name: string;
  status: string;
};

async function getServices(): Promise<Service[]> {
  try {
    const res = await fetch('http://localhost:3000/api/services', { //TODO: set env variable
      cache: "no-store",

      signal: AbortSignal.timeout(15000)
    });
    
    if (!res.ok) throw new Error("Failed to fetch services"); //TODO : graceful fail
    const data = await res.json();
    return data.services;
  } catch (error) {
    console.error('Error fetching services:', error);
    return [];
  }
}


function ServiceSkeleton() {
  return (
    <div className={styles.skeletonCard}>
      <div className={styles.skeletonInfo}>
        <div className={styles.skeletonDot}></div>
        <div className={styles.skeletonText}></div>
      </div>
      <div className={styles.skeletonBadge}></div>
    </div>
  );
}

export default async function ServiceStatus() {
  // Server-side data fetching
  const services = await getServices();

  return (
    <div className={styles.serviceStatusContainer}>
      <header className={styles.statusHeader}>
        <h1 className={styles.statusHeaderH1}>Service Status Dashboard</h1>
        <h2 className={styles.lastUpdated}>Server-side rendered</h2>
      </header>

      <div className={styles.servicesList}>
        {services.length === 0 ? (
          <>
            {Array.from({ length: 14 }).map((_, index) => (
              <ServiceSkeleton key={index} />
            ))}
          </>
        ) : (
          services.map((service) => (
            <ServiceCard key={service.id} service={service} />
          ))
        )}
      </div>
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
  
