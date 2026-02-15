import express from 'express';
import bodyParser from 'body-parser';

const app = express();
const PORT = 4000;

app.use(bodyParser.json());

app.post('/dispatch', (req, res) => {
    console.log('[Mock Dispatch Service] Received HIGH priority incident:', req.body);
    res.json({ status: 'received' });
});

app.listen(PORT, () => {
    console.log(`Mock Dispatch Service for HIGH priority is running on http://localhost:${PORT}`);
});
