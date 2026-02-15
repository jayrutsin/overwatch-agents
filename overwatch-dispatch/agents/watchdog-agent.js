const axios = require('axios');
const { sendNotification } = require('./ntfy-agent');

/**
 * Periodically checks the health of the NestJS core server.
 * Alerts the commander if the system is unreachable.
 */
function checkSystemHealth() {
    const coreUrl = 'http://localhost:3000/status';
    const intervalMs = 10000; // 10 seconds

    console.log(`[Watchdog Agent] Monitoring starts at ${coreUrl} (Interval: 10s)`);

    setInterval(async () => {
        try {
            await axios.get(coreUrl, { timeout: 3000 });
            console.log('✅ Core Online');
        } catch (error) {
            console.error(`[Watchdog Agent] 🚨 SYSTEM DOWN: CORE DISCONNECTED (${error.message})`);

            // Trigger emergency notification
            sendNotification({
                type: 'CRITICAL',
                priority: 'HIGH',
                text: '🚨 SYSTEM DOWN: CORE DISCONNECTED! The core NestJS server is unreachable.'
            });
        }
    }, intervalMs);
}

module.exports = { checkSystemHealth };
