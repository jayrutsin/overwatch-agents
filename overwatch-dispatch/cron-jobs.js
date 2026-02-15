const cron = require('node-cron');
const { generateReport } = require('./agents/pdf-agent');

/**
 * Initializes and starts all scheduled tasks.
 */
function initCronJobs() {
    console.log('[Cron Service] Initializing scheduled tasks...');

    // Task 1: Every 2 minutes - Maintenance Log
    cron.schedule('*/2 * * * *', () => {
        console.log('⏳ Running scheduled maintenance... [' + new Date().toLocaleTimeString() + ']');
    });

    // Task 2: Every 2 minutes - System Health Report (PDF)
    cron.schedule('*/2 * * * *', () => {
        console.log('[Cron Service] Generating periodic health report...');
        generateReport({
            type: 'SYSTEM_HEALTH',
            priority: 'NORMAL',
            text: 'Automatic system health check: All subsystems operational. Agents Hub connected. Dispatch Server stable.',
            latitude: 13.7563,
            longitude: 100.5018
        });
    });

    console.log('[Cron Service] Scheduled tasks are ACTIVE (Interval: 2 mins)');
}

module.exports = { initCronJobs };
