---
layout: default
steps: true
source: eudi-wallet.gov.de; d-you.gov.de/faq; Bundestag; Drs. 21/7319; openCoDE
logos: d-you
---
## So kommt ihr an d-you

- **Freiwillig und kostenlos**: ersetzt den Ausweis nicht, z. B. bei der Polizeikontrolle
- **Einrichten**: Personalausweis per NFC ans Handy halten, eID-PIN eingeben
- **Wallet-PIN**: selbst festlegen, fertig
- **Zwei PINs**: eID-PIN (App: „Karten-PIN“) nur zum Einrichten, Wallet-PIN (App: „Digitaler‑Ausweis‑Code“) beim Vorzeigen des Ausweises
- **Sperrcode**: aus der Einrichtung sicher ablegen, für den Fall, dass das Handy weg ist

Note:

- Anbieter: Common Codes GmbH, Tochter von SPRIND; baut und betreibt d‑you im Auftrag des Digitalministeriums. Ersetzt keinen Ausweis.
- Einrichtung: App installieren, Bildschirmsperre aktivieren; geht auch mit elektronischem Aufenthaltstitel.
- Zwei PINs: eID-PIN nur beim Einrichten (und nach „PIN vergessen“), Wallet-PIN bei jeder Vorlage des Ausweises; Namen in der App laut d-you.gov.de/faq.
- Überleitung: Die Wallet-PIN schützt Schlüssel im d-you-Backend, nicht auf dem Handy. Mehr bei „Wie sicher ist das?“.

Details:

Anbieter: Common Codes GmbH im Auftrag des Digitalministeriums, „Wallet Provider und zentraler Orchestrator des Ökosystems“ (eudi-wallet.gov.de, Bug-Bounty-Meldung vom 13.10.2026; Drs. 21/7319). Mehr dazu im Kapitel „Wer baut d-you?“. Private Wallets sollen später ebenfalls zugelassen werden (eudi-wallet.gov.de/ueber). Ersetzt keinen Ausweis: bestehende Identifizierungsmittel „würden nicht ersetzt“ (Bundestag, 15.10.2026).

Einrichtung: Vorher App installieren und Bildschirmsperre aktivieren (Architekturdokumentation 2.5: „Lock Screen Required“). Geht auch mit elektronischem Aufenthaltstitel (Nicht-EU-Bürger). Technisch über das AusweisApp-SDK. Ausgabe in zwei Formaten (SD-JWT VC und ISO mdoc).

Brücke zum nächsten Kapitel: Die Wallet-PIN schützt Schlüssel im d-you-Backend, nicht auf dem Handy. Was das heißt, kommt gleich bei „Wie sicher ist das?“.

Logo: Common Codes hat das d-you-Logo am 02.12.2026 per E-Mail für den Vortrag geschickt (Antwort auf die Frage nach der Nutzung).
