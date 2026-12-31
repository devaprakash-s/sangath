# Sangath - Multilingual Voice-First Companion for Senior Citizens

Built for the **BHASHINI Senior Citizen Digital Innovation Challenge (Sangath App)** in collaboration with the **Department of Information Technology, Electronics & Communications, Government of Goa** and **Digital India BHASHINI Division (DIBD)**.

- **Live Demo:** https://devaprakash-s.github.io/sangath/
- **Team / Organisation:** Dev Sathya Consulting & Ventures (India)
- **Contact:** dev@devsathya.com

## Why Sangath

Senior citizens often hesitate to use conventional mobile apps due to text-heavy menus, small targets, language barriers, and fear of tapping the wrong option. Sangath replaces complex menus with a calm, dignified **"One Voice, Four Doors"** design:

1. **Prominent Voice-First Companion**: One central breathing microphone button supporting **Konkani (`gom`)**, **Marathi (`mr`)**, **Hindi (`hi`)**, and **English (`en`)** at launch, extensible to all **22 Indian languages** via BHASHINI ULCA + Dhruva ASR, NMT, and TTS pipelines, with spoken confirmations before every sensitive action.
2. **1-Tap Daily Well-Being Check-In**: Simple green confirmation bar that updates the assigned Police Beat Officer and resets the 24-hour missed-check-in escalation timer.
3. **Emergency SOS & Confidential Protection Shield**:
   - 5-second accidental-tap cancel safety net, direct 1-tap cards for **112 Police**, **108 Ambulance**, and **14567 Elderline**.
   - **Independent Granular Location Consent**: separate switches for Goa Police Beat Officer vs Family Contact (enabling one never implies the other).
   - **Confidential Abuse, Abandonment, Property Coercion & Fraud Reporting**: routed directly to **Elderline 14567 & Maintenance Tribunal**, strictly invisible to family contacts.
4. **Goa Services, Digital Senior ID & Home Care**:
   - Digital Senior Citizen Identity Card with **DSSS** pension status and **KTC 50% bus concession** badge.
   - 1-tap requests for **PHC Doctor Home Visits**, **Medicine Refill Delivery**, **Jeevan Pramaan Life Certificate help**, and **Verified Community Volunteers**.
5. **Synchronized Civic Interfaces**:
   - **Beat Officer Field App**: real-time SOS reception, registered beat roster, missed check-ins, and geo-tagged physical visit logging.
   - **Goa State Control Room Dashboard**: North Goa / South Goa visibility, Elderline 14567 unified tickets, Maintenance Tribunal confidential queue, and government API connector status.
   - **BHASHINI ULCA & Dhruva Console**: live pipeline traces, official ULCA/Dhruva JSON payloads, and zero-code-change Udyat API key activation.

## Architecture & Offline-First Engineering

- **Lightweight PWA**: ~105 KB gzipped production bundle with Service Worker offline caching for affordable Android smartphones and patchy 2G/3G connectivity.
- **Accessibility**: Warm low-glare ivory palette (`#FAF7F2`), WCAG AAA primary ink contrast, touch targets `>= 52px`, instant `A+`/`A++` font scaling, High-Contrast Mode, and calm `0.88x` speech rate read-aloud.
- **DPDP Privacy by Design**: Routine location pings auto-purge after 24 hours; witnessed assisted-consent logging for verified volunteers and e-Seva Kendra operators.

## Run & Verify Locally

```bash
npm install
npm run typecheck
npm run test
npm run build
```
