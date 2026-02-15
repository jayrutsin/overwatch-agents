import express from 'express';
import bodyParser from 'body-parser';
import webhookRouter from './routes/webhook';

const app = express();
const PORT = process.env.PORT || 4000;

app.use(bodyParser.json());

app.use((req, res, next) => {
    console.log(`[Server] ${req.method} ${req.url}`);
    next();
});

// Routes
app.use('/webhook', webhookRouter);
app.use('/dispatch', webhookRouter); // Alias /dispatch to the webhookRouter for Mission 9 compatibility

app.get('/health', (req, res) => {
    res.json({ status: 'OK', message: 'Agent Hub API Gateway is running' });
});

app.listen(PORT, () => {
    console.log(`Agent Hub API Gateway is running on http://localhost:${PORT}`);
});
