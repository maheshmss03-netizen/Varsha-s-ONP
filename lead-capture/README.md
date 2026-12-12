# Save enquiries to Google Sheet + email

1. Create a new Google Sheet (any name, e.g. "ONP enquiries").
2. In the sheet: Extensions > Apps Script. Delete the sample code and paste all of `Code.gs`.
3. Replace `PUT-HER-EMAIL-HERE@example.com` with the email that should get alerts.
4. Click Deploy > New deployment > type "Web app".
   - Execute as: Me
   - Who has access: Anyone
5. Click Deploy, approve the permissions, and copy the Web app URL (ends in `/exec`).
6. Paste that URL into `LEAD_URL` in `index.html` (search for `var LEAD_URL`), then merge.
7. Test: submit the form on the site; a row appears in the sheet and an email arrives.

If you change `Code.gs` later, use Deploy > Manage deployments > edit > New version.
