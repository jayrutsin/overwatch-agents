import express from 'express';
import bodyParser from 'body-parser';

const app = express();
const PORT = 4001; // Security Agent Port

app.use(bodyParser.json());

app.post('/task', (req, res) => {
    console.log('[Mock Security Agent] Received task:', req.body);
    res.json({
        status: 'success',
        agent: 'Security Agent',
        processedAt: new Date().toISOString(),
        result: 'Analysis complete. No threats detected.'
    });
});

app.listen(PORT, () => {
    console.log(`Mock Security Agent is running on http://localhost:${PORT}`);
});
