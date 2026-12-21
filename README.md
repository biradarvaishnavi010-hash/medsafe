# MedSafe prototype

A responsive medication-reminder demonstration with patient setup, clinician-entered medicine schedules, reminder status, browser alarm, acknowledgement, missed-dose simulation, caregiver event log, CSV export, and an optional SMS backend.

## Run locally
1. Install Node.js (LTS).
2. Open this folder in a terminal.
3. Run `npm install`.
4. Run `npm start`.
5. Open `http://localhost:3000`.

The static prototype also runs by opening `public/index.html`, but SMS integration only works through the Node server.

## Judge demo
1. Open Setup and choose **Load demo patient**.
2. Go to Today and press **Trigger next dose now**.
3. Press **I took my medicine** to record acknowledgement, or **Simulate missed dose** to create a missed event.
4. Open Caregiver log to inspect the simulated message. Export the log as CSV if needed.
5. Change notification mode in Setup. Demo mode never sends an SMS.

## Medicine catalogue and verification
No list of drug names is bundled in this student prototype. Enter only medicine names copied from an existing clinician-provided prescription. To add a 200-record catalogue, have your project mentor obtain an authorized, dated export/API response from the ABDM Drug Registry (https://drugregistry.abdm.gov.in/) and review the fields, source identifiers, and retrieval date before importing it. The government registry reports standardized generic, branded, and substance records and offers APIs for interoperability; a registry entry does not itself validate a patient's prescription or allergy safety. Official overview: https://www.pib.gov.in/PressReleasePage.aspx?PRID=2278991

## Real SMS setup (optional)
1. Create and configure an SMS provider account suitable for your region and comply with applicable telecom rules and consent requirements.
2. Copy `.env.example` to `.env` and add provider credentials on the server only.
3. Run `npm install` and `npm start` on a server with HTTPS in production.
4. Select **Both** or **Real SMS only**. The app posts to `/api/send-sms`.

The included backend example uses Twilio. Sender registration, destination permissions, regional delivery rules, and account approval may apply. Do not put credentials in frontend JavaScript or a public repository.

## Important limitations
- The alarm and missed-dose scheduler in this prototype run while the webpage is open. Browser throttling, sleep, closed tabs, and mobile OS battery controls can delay or stop timers.
- For reliable background reminders, deploy server-side scheduling plus push notifications / a properly installed PWA or native mobile app.
- Real SMS is unavailable until credentials and provider configuration are supplied.
- ESP32 integration is a demo placeholder. Connect the ESP32 to an authenticated backend endpoint before using physical acknowledgement.
- Data is stored in the current browser's localStorage. It is not a secure patient database and should contain fictional demo data only.
- Allergy selections are recorded only; no clinical allergy checking is performed. Never use this prototype to make medication decisions.
- A button press records acknowledgement, not ingestion.
