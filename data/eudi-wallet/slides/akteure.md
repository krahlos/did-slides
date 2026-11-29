---
layout: diagram
source: eudi-wallet.gov.de; Drs. 21/7319; Bundestag
---
## Wer am Ende was macht

```mermaid
flowchart LR
  bmds["<b>BMDS</b><br>Auftrag"] -->|beauftragt| sprind["<b>SPRIND</b><br>Entwicklung"]
  sprind -->|übergibt den Betrieb| cc["<b>Common Codes</b><br>Anbieter"]
  cc -->|betreibt| app["<b>d-you</b>"]
  bnetza["<b>Bundesnetzagentur</b><br>Aufsicht"] -.->|beaufsichtigt| cc
  bsi["<b>BSI</b><br>Sicherheitsprüfung"] -.->|prüft| app
  bounty["<b>Sicherheitsforschende</b><br>Bug-Bounty"] -.->|prüfen| app
  oss["<b>Öffentlichkeit</b><br>offener Quellcode"] -.->|kann prüfen| app
```

Note:
Beziehungen: Auftrag BMDS an SPRIND (eudi-wallet.gov.de: „Im Auftrag des BMDS entwickelt SPRIND die staatliche EUDI-Wallet“); BMDS seit 05/2025 zuständig, vorher BMI. Common Codes ist Wallet Provider („Wallet Provider und zentraler Orchestrator des Ökosystems“, eudi-wallet.gov.de, Bug-Bounty-Meldung 13.10.2026). BSI: Sicherheitseinschätzung nach TR-03189 und TR-03107 zum Start (Drs. 21/7319, Frage 18). Bug-Bounty: unabhängige Sicherheitsforschende prüfen d-you seit Mitte September 2026 über HackerOne (eudi-wallet.gov.de, 13.10.2026). Offener Quellcode: Apps und Backend auf GitHub (german-national-wallet), also kann jede und jeder den Code prüfen; ob und wie viele das tun, ist nicht belegt, daher „kann prüfen“. Bewusst „übergibt den Betrieb“ statt „Tochter“: Die Gesellschafter von Common Codes sind noch nicht aus einer Primärquelle belegt (siehe Folie SPRIND).

Partner laut Projektseite: BSI, Bundesdruckerei, Fraunhofer AISEC, PwC, Agentur Meiré und Meiré. Common Codes im Mai 2026 als Orchestrator gegründet. Aufsicht laut Digitale Identitätengesetz.

Bundesnetzagentur hat die Logo-Nutzung abgelehnt (24.11.2026); im Diagramm daher nur Text, keine Logos.

PRÜFEN: Logo-Rechte BMDS und Common Codes (Anfragen siehe .cache/logo-rechte/tracking.csv).
