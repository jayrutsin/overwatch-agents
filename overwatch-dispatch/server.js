const express = require('express');
const cors = require('cors');
const axios = require('axios');
const bodyParser = require('body-parser');
require('dotenv').config();
const { sendNotification } = require('./agents/ntfy-agent');
const { generateReport } = require('./agents/pdf-agent');
const { sendDiscordAlert } = require('./agents/discord-agent');
const { sendEmail } = require('./agents/email-agent');
const { translate, formatMultiLang } = require('./agents/translator-agent');
const { initCronJobs } = require('./cron-jobs');
const { checkSystemHealth } = require('./agents/watchdog-agent');

const app = express();
const PORT = 4000;

app.use(cors());
app.use(express.json());
app.use(bodyParser.urlencoded({ extended: true }));

app.get('/', (req, res) => {
    res.json({ status: 'OK', message: 'Dispatch Server is ONLINE and waiting for HIGH priority alerts.' });
});

app.post('/dispatch', (req, res) => {
    console.log('🚨 ALERT RECEIVED:', req.body);

    const translations = translate(req.body.text);
    const multiLangText = formatMultiLang(translations);

    const translatedData = { ...req.body, text: multiLangText };

    // Trigger Agents
    sendNotification(translatedData); // 5 Languages for Mobile
    generateReport(req.body);         // Original Thai for PDF
    sendDiscordAlert(translatedData); // 5 Languages for Discord
    sendEmail(req.body);              // Original Thai for Email

    res.json({ status: 'received' });
});

app.listen(PORT, () => {
    console.log(`Dispatch Server is running on http://localhost:${PORT}`);

    // Mission 15: Start Scheduled Tasks (Disabled by User Request)
    // initCronJobs();

    // Mission 20: Start Watchdog Agent
    checkSystemHealth();
});
