const PDFDocument = require('pdfkit');
const fs = require('fs');
const path = require('path');

/**
 * Generates a confidential PDF report for an incident.
 * @param {Object} incidentData - Data containing type, text, etc.
 */
function generateReport(incidentData) {
    const doc = new PDFDocument();
    const timestamp = Date.now();
    const fileName = `report-${timestamp}.pdf`;
    const reportsDir = path.join(__dirname, '../reports');

    // Ensure reports directory exists
    if (!fs.existsSync(reportsDir)) {
        fs.mkdirSync(reportsDir, { recursive: true });
    }

    const filePath = path.join(reportsDir, fileName);
    const stream = fs.createWriteStream(filePath);

    doc.pipe(stream);

    // Header: CONFIDENTIAL REPORT in Red
    doc.fillColor('red')
        .fontSize(25)
        .text('CONFIDENTIAL REPORT', { align: 'center' });

    doc.moveDown();

    // Incident Details
    doc.fillColor('black')
        .fontSize(14)
        .text(`Generated At: ${new Date().toLocaleString()}`)
        .moveDown(0.5)
        .text(`Incident Type: ${incidentData.type || 'N/A'}`)
        .moveDown(0.5)
        .text(`Priority: ${incidentData.priority || 'N/A'}`)
        .moveDown(0.5)
        .text(`Coordinates: ${incidentData.latitude || 'N/A'}, ${incidentData.longitude || 'N/A'}`)
        .moveDown();

    doc.fontSize(16)
        .text('Incident Description:', { underline: true })
        .fontSize(12)
        .text(incidentData.text || 'No description provided.')
        .moveDown();

    doc.fontSize(10)
        .fillColor('gray')
        .text('----------------------------------------------------', { align: 'center' })
        .text('Overwatch Tactical Defense System - Internal Use Only', { align: 'center' });

    doc.end();

    console.log(`[PDF Agent] Report generated: ${filePath}`);
    return filePath;
}

module.exports = { generateReport };
