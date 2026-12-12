/**
 * Saves each booking-form enquiry to a Google Sheet and emails it.
 * Setup steps: see README.md in this folder.
 */
var NOTIFY_EMAIL = 'PUT-HER-EMAIL-HERE@example.com'; // where alerts go (edit in Google, not in GitHub)

function doPost(e) {
  try {
    var d = JSON.parse(e.postData.contents);
    var sheet = SpreadsheetApp.getActiveSpreadsheet().getSheets()[0];
    if (sheet.getLastRow() === 0) {
      sheet.appendRow(['Received', 'Name', 'Phone', 'Email', 'Goal', 'Mode', 'Preferred date', 'Preferred time', 'Notes']);
    }
    // a leading ' stops a cell being read as a formula
    var safe = function (v) { v = String(v || ''); return /^[=+\-@]/.test(v) ? "'" + v : v; };
    sheet.appendRow([new Date(), safe(d.name), safe(d.phone), safe(d.email), safe(d.goal),
                     safe(d.mode), safe(d.date), safe(d.time), safe(d.notes)]);
    MailApp.sendEmail({
      to: NOTIFY_EMAIL,
      subject: 'New consultation enquiry: ' + String(d.name || '').slice(0, 60),
      body: 'Name: ' + d.name + '\nPhone: ' + d.phone + '\nEmail: ' + (d.email || '-') +
            '\nGoal: ' + d.goal + '\nMode: ' + d.mode + '\nPreferred date: ' + (d.date || '-') +
            '\nPreferred time: ' + (d.time || '-') + '\nNotes: ' + (d.notes || '-')
    });
    return ContentService.createTextOutput('ok');
  } catch (err) {
    return ContentService.createTextOutput('error');
  }
}
