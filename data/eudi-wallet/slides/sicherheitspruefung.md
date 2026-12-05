---
layout: default
source: Drs. 21/7319; eudi-wallet.gov.de; BSI (Beschleunigte Sicherheitszertifizierung)
---
## Wer prüft die Sicherheit?

- **Zum Start**: Sicherheitseinschätzung nach BSI-Richtlinien, noch kein Zertifikat
- **Angestrebt**: erstes BSI-Zertifikat im Kurzverfahren[^bsz] für App und Schlüsseldienst
- **Später**: volles BSI-Zertifikat, wenn alle Funktionen da sind
- **Quellcode**: offen, dazu eine Prüfung des Codes
- **Bug-Bounty**: Prämien für gefundene Lücken seit Mitte September 2026, bis 40.000 US-Dollar

[^bsz]: Beschleunigte Sicherheitszertifizierung: schlankes Prüfverfahren des BSI mit kurzer, planbarer Dauer

Note:

- Auf der Folie vereinfacht: Richtlinien = TR‑03189 und TR‑03107; Code-Prüfung nach OWASP.
- Zum Go-Live Anfang Januar 2027: Sicherheitseinschätzungen nach TR‑03189 und TR‑03107; Zertifizierung erst später.
- Bug-Bounty über HackerOne, bis 40.000 US-Dollar.
- Quellcode offen auf GitHub, Architektur auf openCoDE.
- Nur Maßnahmen nennen, nicht bewerten; Kritik im Kapitel „Was wird kritisiert?“.

Details:
Drs. 21/7319, Antwort zu Frage 18: „Zum Go-Live Anfang Januar 2027 werden die Sicherheitseinschätzungen nach TR‑03189 und TR‑03107 vorliegen. Es wird zudem eine Beschleunigte Sicherheitszertifizierung (BSZ) für die Wallet-App und die Wallet Secure Cryptographic Application (WSCA) angestrebt. Die Zertifizierung der staatlichen EUDI-Wallet nach TR‑03189 wird zu einem späteren Zeitpunkt, wenn diese alle eIDAS‑2.0-Funktionen enthält, erfolgen.“

Beschleunigte Sicherheitszertifizierung (BSZ): laut BSI ein „schlanker Ansatz zur Zertifizierung von IT-Produkten“, mit dem Ziel, die Dauer „relativ gering und insbesondere planbar“ zu halten; setzt die Norm EN 17640 (FiT CEM) um. Wallet Secure Cryptographic Application (WSCA) und Wallet-Instanz sind eigene Geltungsbereiche (bsi.bund.de, geprüft 5.12.2026). Einen Termin für die BSZ von d-you nennt die Bundesregierung nicht.

Danach entscheidet die Bundesregierung „unter Berücksichtigung eventueller Restrisiken“ über den Start. Das Zitat steht auch auf der Folie „Sicherheit“ im Kapitel „Was wird kritisiert?“; hier nur die Maßnahmen nennen, nicht bewerten.

Bug-Bounty (eudi-wallet.gov.de, 13.10.2026): über HackerOne, zuerst App und Dienste im Hintergrund in der Testumgebung, schrittweise erweitert (PID-Provider, EUDI Hub, Prüf-App, Sperr-Website). Prämien von 15.000 bis 40.000 US-Dollar für „außergewöhnlich schwerwiegende“ Lücken. Common Codes bewertet die Meldungen abschließend.

Quellcode: GitHub-Organisation „german-national-wallet“ (Apps unter EUPL-1.2, Bibliotheken und Backend unter Apache-2.0, geprüft 29.11.2026; QR-Code auf der Folie „Was wo gespeichert wird“). Architektur offen auf openCoDE.

Architekturentscheidung: Optionsanalyse von SPRIND, BSI, BMI und BfDI, Entscheidung „unter Zustimmung des BSI“ (Drs. 21/7319).
