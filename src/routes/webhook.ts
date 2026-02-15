import { Router } from 'express';
import { agentDistributor } from '../services/agent-distributor';

const router = Router();

router.post('/', async (req, res) => {
    const payload = req.body;

    if (!payload || !payload.type) {
        return res.status(400).json({ error: 'Invalid payload. Missing "type" field.' });
    }

    const result = await agentDistributor.distribute(payload);

    if (result.status === 'error') {
        return res.status(500).json(result);
    }

    res.json({
        message: 'Webhook processed and distributed successfully',
        agentResponse: result
    });
});

export default router;
