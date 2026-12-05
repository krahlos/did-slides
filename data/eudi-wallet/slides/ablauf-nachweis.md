---
layout: diagram
source: eudi-wallet.gov.de; Drs. 21/7319; Architekturdokumentation v0.20.1
---
## Wie ein Nachweis weitergegeben wird

```mermaid
flowchart TB
  a["<b>Aussteller</b><br>z. B. Ausweisdaten"] -->|signierter Nachweis| b["<b>d-you</b><br>auf dem Handy"]
  b -->|nur freigegebene Angaben| c["<b>Dienst</b><br>z. B. Bank"]
```

- Der Aussteller signiert den Nachweis, wie ein Siegel: Jeder kann es prüfen, nur der Aussteller kann es setzen
- Die Wallet zeigt, wer fragt und was
- Erst nach Zustimmung gehen die Daten direkt an den Dienst
- Der Dienst prüft die Signatur mit dem öffentlichen Schlüssel des Ausstellers

Note:

- Die Wallet prüft jede Anfrage gegen den registrierten Zweck; passt sie nicht, lehnt sie automatisch ab.
- Echtheit per Signatur ohne „Phone Home“: Der Aussteller erfährt nicht, wo man den Ausweis zeigt.
- Vor Ort: QR-Code und Bluetooth. Zum Start kein Ausweis bei der Polizeikontrolle, kein Lichtbild.
- Die Signatur ist Kern der Kritik (Folie „Datenschutz“).

Details:
Ablauf laut Projektseite „Mit digitalen Nachweisen einfach, sicher und datensparsam durch den Alltag“ (eudi-wallet.gov.de, 15.09.2026), Beispiel dort: Autovermietung fragt Fahrzeugklassen und Gültigkeit aus dem Führerschein ab.

Vor der Anzeige prüft die Wallet, ob die Anfrage zum registrierten Anwendungsfall des Dienstes passt; sonst lehnt sie die Anfrage automatisch ab.

Ohne Rückfrage: Laut Drs. 21/7319 (Antwort zu Frage 9) ist jeder Nachweis mit ECDSA signiert. Das erlaubt die Prüfung auf Echtheit, „ohne dass ein ‚Rückruf‘ an den Aussteller (‚Phone Home‘) erforderlich ist“. Der Aussteller erfährt also nicht, wo man den Ausweis vorzeigt.

Wie der Dienst prüft (Architekturdokumentation v0.20.0, geprüft 5.12.2026): Der PID-Provider signiert den Ausweis-Nachweis mit seinem privaten Schlüssel (pp_pid_auth_prvk); der Dienst prüft ihn mit dem passenden öffentlichen Schlüssel (pp_pid_auth_pubk), Kapitel 2.2 und 3.2.2, Schritt 040–041. Öffentliche Schlüssel werden laut Kapitel 2.3 „through PKIs, trust lists, or directly“ verteilt; für den PID-Schlüssel nennt die Dokumentation keinen bestimmten Weg, also nicht mehr behaupten. v0.20.1 (04.12.2026) nennt zusätzlich einen „Trust List Provider“, der Listen vertrauenswürdiger Stellen unter trustlists.eudihub.de veröffentlicht (Kapitel 2.1); ob der PID-Schlüssel darüber verteilt wird, steht dort nicht ausdrücklich.

Selektive Offenlegung trotz Signatur: Formate sind SD-JWT VC und mdoc (ISO/IEC 18013-5). Die Wallet entfernt nicht angefragte Angaben (bei SD-JWT VC die „Disclosures“, bei mdoc die „IssuerSignedItemBytes“), Kapitel 3.2.2, Schritt 018. Die Signatur des Ausstellers bleibt dabei gültig.

Ein Besitznachweis (Proof of Possession) zeigt dem Dienst, dass der Nachweis wirklich in diese Wallet ausgestellt wurde. Das soll Diebstahl und Weitergabe verhindern. Technisch signiert die Wallet dazu eine Zufallszahl des Dienstes (Nonce, im „Key Binding JWT“ bzw. „DeviceAuthentication“); beim Ausweis liegt dieser Schlüssel im d-you-Backend (Remote WSCA), Kapitel 3.2.2.

Vor Ort: Übertragung per QR-Code und Bluetooth, das Handy bleibt in der eigenen Hand (Projektseite). Den Ausweis zeigt man zum Start laut Architekturdokumentation nur online auf demselben Gerät vor („same-device flow“, Kapitel 3.2.2); andere Nachweise auch über ein zweites Gerät (Kapitel 3.3.2).

Geprüft 30.11.2026: Für „vor Ort“ gibt es keinen Termin, und die offiziellen Quellen sind nicht einheitlich. Die FAQ nennt Nachweise „im Internet wie auch vor Ort“. Der Faktencheck (eudi-wallet.gov.de, 02.11.2026) sagt: „Zum Start lässt sich d-you bei einer Polizeikontrolle noch nicht als Ausweis vorzeigen“, der digitale Ausweis enthält zum Start kein Lichtbild.

Die Signatur ist auch der Kern der Kritik auf der Folie „Datenschutz“ im Kapitel „Was wird kritisiert?“.
