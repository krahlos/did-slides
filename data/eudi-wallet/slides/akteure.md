---
layout: diagram
source: eudi-wallet.gov.de; Drs. 21/7319; Drs. 21/7408; GitHub
---
## Wer am Ende was macht

```mermaid
flowchart LR
  bmds["<b>BMDS</b><br>Auftrag"] -->|beauftragt| sprind["<b>SPRIND</b><br>Entwicklung"]
  sprind -->|übergibt den Betrieb| cc["<b>Common Codes</b><br>Anbieter"]
  cc -->|bietet an| app["<b>d-you</b>"]
  bnetza["<b>Bundesnetzagentur</b><br>Aufsicht"] -.->|beaufsichtigt| cc
  bsi["<b>BSI</b><br>Sicherheitsprüfung"] -.->|prüft| app
  bounty["<b>Sicherheitsforschende</b><br>Bug-Bounty"] -.->|prüfen| app
  oss["<b>Öffentlichkeit</b><br>offener Quellcode"] -.->|kann prüfen| app
```

Note:
- BMDS beauftragt SPRIND (vorher BMI). Common Codes ist Wallet Provider.
- „Übergibt den Betrieb“, nicht „Tochter“: aus SPRIND abgespalten. Technischen Betrieb macht ein „Betriebspartner“.
- Prüfung: BSI-Verfahren TR‑03189 und TR‑03107, Bug-Bounty seit Mitte September 2026, Code auf GitHub („kann prüfen“).

Details:
Beziehungen: Auftrag BMDS an SPRIND (eudi-wallet.gov.de: „Im Auftrag des Bundesministeriums für Digitales und Staatsmodernisierung (BMDS) entwickelt die Bundesagentur für Sprunginnovationen (SPRIND) die staatliche EUDI-Wallet.“); heute ist das BMDS zuständig (gegründet 05/2025), vorher das BMI. Common Codes ist Wallet Provider („Wallet Provider und zentraler Orchestrator des Ökosystems“, eudi-wallet.gov.de, Bug-Bounty-Meldung 13.10.2026). BSI: Zum Go-Live „werden die Sicherheitseinschätzungen nach TR‑03189 und TR‑03107 vorliegen“, dazu eine angestrebte Beschleunigte Sicherheitszertifizierung (BSZ) (Drs. 21/7319, Frage 18). Beides sind BSI-Verfahren; dass das BSI selbst prüft, steht dort nicht wörtlich. Bug-Bounty: unabhängige Sicherheitsforschende prüfen d-you seit Mitte September 2026 über HackerOne (eudi-wallet.gov.de, 13.10.2026). Offener Quellcode: Apps und Backend auf GitHub (german-national-wallet), also kann jede und jeder den Code prüfen; ob und wie viele das tun, ist nicht belegt, daher „kann prüfen“. Bewusst „übergibt den Betrieb“ statt „Tochter“: Common Codes ist aus SPRIND abgespalten (Handelsregister, Eintragung 17.09.2026, über North Data); die Gesellschafter sind nicht aus einer Primärquelle belegt (siehe Folie SPRIND). „Bietet an“ statt „betreibt“: Drs. 21/7319 (Frage 2) nennt für den technischen Betrieb einen „Betriebspartner“.

Partner laut Projektseite: BSI, Bundesdruckerei, Fraunhofer AISEC, PwC, Agentur Meiré und Meiré. Common Codes im Mai 2026 als Orchestrator gegründet. Aufsicht: Bundesnetzagentur „für a) die Aufsicht über den Rahmen für die Europäischen Brieftaschen für die Digitale Identität“ (Regierungsentwurf DIdG, Drs. 21/7408, Art. 1 § 2 Abs. 2 Nr. 4). Der Bundestag hat das Gesetz am 15.10.2026 mit Änderungen (Drs. 21/8617) beschlossen; nicht geprüft, ob diese Nummer geändert wurde und ob das Gesetz verkündet ist.

Bundesnetzagentur hat die Logo-Nutzung abgelehnt (24.11.2026); im Diagramm daher nur Text, keine Logos.

PRÜFEN: Logo-Rechte BMDS und Common Codes (Anfragen siehe .cache/logo-rechte/tracking.csv).
