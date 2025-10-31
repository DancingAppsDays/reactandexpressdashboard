import express from 'express';
import path from 'path';
import cors from 'cors';
import { fileURLToPath } from 'url';
import fs from 'fs';

const app = express();
const PORT = 3000;

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

app.use(cors());

app.use('/static', express.static(path.join(__dirname, 'Static Files')))

app.get('/file', (req, res) => {
    res.sendFile(path.join(__dirname, 'image.jpg'));
});

app.get('/', (req, res) => {
    res.status(200);
    res.send("Welcome to root URL of Server");
});

app.post('/', (req, res) => {
    const { name } = req.body;

    res.send(`Welcome ${name}`);
})

app.get('/api/services', (req, res) => {

    const dataPath = path.join(__dirname, 'serviceData.json');

    const delay = Math.floor(Math.random() * 5000) + 5000;

    setTimeout(() => {
        fs.readFile(dataPath, 'utf8', (err, data) => {
            if (err) {
                return res.status(500).json({ error: 'Could not read service data.' });
            }
            const json = JSON.parse(data);
            // Merge service names and statuses
            const services = json.services.map(service => {
                const statusObj = json.statuses.find(s => s.serviceId === service.id);
                const statusCode = statusObj ? statusObj.status : null;
                const statusName = statusCode !== null ? json.statusCodes[statusCode] : 'unknown';
                return {
                    id: service.id,
                    name: service.name,
                    status: statusName
                };
            });
            res.json({ services });
        });
    }, delay);
});


app.listen(PORT, (error) => {
    if (!error)
        console.log("Server is Successfully Running");
    else
        console.log("Error occurred, server can't start", error);
}
);