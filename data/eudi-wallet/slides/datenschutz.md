---
layout: table
source: Drs. 21/7319, Antwort zu Frage 9 und 10
qr: https://github.com/german-national-wallet
---
## Was wo gespeichert wird

| Wo | Was |
| --- | --- |
| Auf dem Handy | Ausweis, Nachweise, Protokoll |
| Im d‑you‑Backend | Pseudonyme Kennung, Status, Schlüssel, Sperrcode, Gerätemodell, System- und App-Version |
| Beim Dienst | Nur die freigegebenen Angaben, nur für den registrierten Zweck |

**Keine zentrale Speicherung** von Ausweisdaten, Nachweisen oder Nutzungsverlauf

Note:
Betreiber des d-you-Backends ist Common Codes (Wallet Provider), siehe Kapitel „Wer baut das?“.

Bewusst als Angaben der Bundesregierung formuliert. Die Kritik dazu kommt im Kapitel „Was wird kritisiert?“.

Drs. 21/7319, Antwort zu Frage 10b: „In diesen Komponenten werden keine Transaktions- oder Nutzungsdaten erhoben. Identitäts- und Nachweisdaten werden nicht zentral gespeichert.“ Gespeichert werden laut Antwort nur Verwaltungsdaten; sie „enthalten keine Klarnamen, keine Nachweisinhalte und keine Nutzungshistorie“. Der EUDI-Hub speichert zusätzlich die Registrierungsdaten der Dienste und Aussteller.

Sperrcode: Laut Architekturdokumentation speichert das d-you-Backend nur einen Hash davon.

Beim Dienst: Antwort zu Frage 9c. Dienste dürfen die Daten nur für den im EUDI-Hub registrierten Zweck verarbeiten; im Übrigen gilt die DSGVO.

Aussteller (Antwort zu Frage 10c) verarbeiten nur die Daten, die sie ohnehin haben, z. B. der PID-Provider die Daten aus dem Personalausweis.

QR-Code: Quellcode von d-you auf GitHub (Apps unter EUPL-1.2, Bibliotheken und Backend unter Apache-2.0, geprüft 29.11.2026). Die Architektur steht offen auf openCoDE: https://bmi.usercontent.opencode.de/eudi-wallet/wallet-development-documentation-public/latest/

Aufbewahrungs- und Löschfristen werden laut Antwort noch in den Betriebskonzepten und der Datenschutz-Folgenabschätzung festgelegt.
