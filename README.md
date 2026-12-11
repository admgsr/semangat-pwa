# SEMANGAT PWA

PWA launcher for **SEMANGAT – Sistem Manajemen Keuangan & Akuntansi Terpadu**.

## Architecture

- GitHub Pages hosts the PWA shell.
- `index.html` embeds the Google Apps Script Web App.
- Authentication, application pages, and data remain in Google Apps Script.
- The service worker does not cache application pages, authentication tokens, patient data, or transactions.

## GitHub Pages setup

1. Open **Settings → Pages**.
2. Under **Build and deployment**, choose **Deploy from a branch**.
3. Select branch **main** and folder **/(root)**.
4. Save and wait for GitHub Pages to publish.

Expected site URL: https://admgsr.github.io/semangat-pwa/

## Important

The Apps Script Web App is configured for public endpoint access, but SEMANGAT must continue to enforce user authentication and authorization in its backend. Never put passwords, session tokens, patient information, or transaction data in this repository.