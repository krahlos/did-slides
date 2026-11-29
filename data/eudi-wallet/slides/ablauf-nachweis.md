---
layout: diagram
source: eudi-wallet.gov.de; Drs. 21/7319
---
## Wie ein Nachweis weitergegeben wird

```mermaid
flowchart TB
  a["<b>Aussteller</b><br>z. B. Ausweisdaten"] -->|signierter Nachweis| b["<b>d-you</b><br>auf dem Handy"]
  b -->|nur freigegebene Angaben| c["<b>Dienst</b><br>z. B. Bank"]
```

- Der Aussteller signiert den Nachweis
- Die Wallet zeigt, wer fragt und was
- Erst nach Zustimmung gehen die Daten direkt an den Dienst
- Der Dienst prüft die Signatur selbst, ohne Rückfrage beim Aussteller

Note:
Ablauf laut Projektseite „Mit digitalen Nachweisen einfach, sicher und datensparsam durch den Alltag“ (eudi-wallet.gov.de, 15.09.2026), Beispiel dort: Autovermietung fragt Fahrzeugklassen und Gültigkeit aus dem Führerschein ab.

Vor der Anzeige prüft die Wallet, ob die Anfrage zum registrierten Anwendungsfall des Dienstes passt; sonst lehnt sie die Anfrage automatisch ab.

Ohne Rückfrage: Laut Drs. 21/7319 (Antwort zu Frage 9) ist jeder Nachweis mit ECDSA signiert. Das erlaubt die Prüfung auf Echtheit, „ohne dass ein ‚Rückruf‘ an den Aussteller (‚Phone Home‘) erforderlich ist“. Der Aussteller erfährt also nicht, wo man den Ausweis vorzeigt.

Ein Besitznachweis (Proof of Possession) zeigt dem Dienst, dass der Nachweis wirklich in diese Wallet ausgestellt wurde. Das soll Diebstahl und Weitergabe verhindern.

Vor Ort: Übertragung per QR-Code und Bluetooth, das Handy bleibt in der eigenen Hand (Projektseite). Zum Start laut Architekturdokumentation nur online auf demselben Gerät („same-device flow“); PRÜFEN, ab wann vor Ort.

Die Signatur ist auch der Kern der Kritik auf der Folie „Datenschutz“ im Kapitel „Was wird kritisiert?“.
