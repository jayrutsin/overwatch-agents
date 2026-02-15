const axios = require('axios');

/**
 * Sends an alert to Discord via Webhook using Embeds format.
 * @param {Object} incidentData - Data containing type, text, etc.
 */
async function sendDiscordAlert(incidentData) {
    // [Action Required]: Replace with your actual Discord Webhook URL
    const webhookUrl = process.env.DISCORD_WEBHOOK_URL || 'YOUR_DISCORD_WEBHOOK_URL_HERE';

    if (webhookUrl === 'YOUR_DISCORD_WEBHOOK_URL_HERE') {
        console.warn('[Discord Agent] Webhook URL not configured. Skipping alert.');
        return;
    }

    const payload = {
        embeds: [{
            title: `🔴 รับแจ้งเหตุ : ${incidentData.type || 'UNKNOWN'}`,
            description: incidentData.text || 'ไม่มีรายละเอียด',
            color: 16711680, // Red in Decimal
            footer: {
                text: 'Overwatch AI System'
            },
            timestamp: new Date().toISOString()
        }]
    };

    try {
        await axios.post(webhookUrl, payload);
        console.log('[Discord Agent] Discord alert sent successfully.');
    } catch (error) {
        console.error('[Discord Agent] Error sending Discord alert:', error.response ? error.response.data : error.message);
    }
}

module.exports = { sendDiscordAlert };
