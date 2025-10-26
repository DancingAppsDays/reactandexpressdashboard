
import React, { useEffect, useState } from 'react';
import axios from 'axios';

function ServiceStatus() {
    const [services, setServices] = useState([]);

    useEffect(() => {
        axios.get('http://localhost:3000/api/services')
            .then(res => setServices(res.data.services))
            .catch(err => console.error(err));
    }, []);

    return (
        <div>
            <h2>Service Status</h2>
            <ul>
                {services.map(service => (
                    <li key={service.id}>{service.name} {service.status}</li>
                ))}
            </ul>
        </div>
    );
}

export default ServiceStatus;