const axios = require('axios');

/**
 * Sends a push notification via ntfy.sh with improved reliability.
 */
async function sendNotification(incidentData) {
    const topic = 'overwatch_rutsinsukmee';
    const url = `https://ntfy.sh/${topic}`;

    const { type, text } = incidentData;

    try {
        console.log(`[Ntfy Agent] Sending multi-lang notification to topic: ${topic}`);

        // Use a simple text body. Ntfy handles UTF-8 (Thai, JP, CN) perfectly in the body.
        await axios.post(url, text, {
            headers: {
                'Title': `OVERWATCH ALERT: ${type}`,
                'Priority': 'urgent',
                'Tags': 'rotating_light,warning,earth_asia'
            }
        });

        console.log('[Ntfy Agent] Notification sent successfully.');
    } catch (error) {
        console.error('[Ntfy Agent] Error sending notification:', error.response ? error.response.data : error.message);
    }
}

module.exports = { sendNotification };
