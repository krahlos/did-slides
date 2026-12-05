---
layout: table
source: Drs. 21/7319, Antwort zu Frage 9 und 10; Architekturdokumentation; eudi-wallet.gov.de (Faktencheck)
qr: https://github.com/german-national-wallet
---
## Was wo gespeichert wird

| Wo | Was |
| --- | --- |
| Auf dem Handy | Ausweis, Nachweise, Protokoll |
| Im d‑you‑Backend | Pseudonyme Kennung, Status, Sperrcode-Hash, Gerätemodell, Versionen; bei Ausweisnutzung Zeit und IP |

**Keine zentrale Speicherung** von Ausweisdaten, Nachweisen oder Nutzungsverlauf

Note:

- Als Angaben der Bundesregierung formulieren; Kritik im Kapitel „Was wird kritisiert?“.
- Keine zentrale Speicherung von Identitäts- und Nachweisdaten, keine Nutzungshistorie.
- Aber: Verbindungsdaten wie Zeitpunkt und IP-Adresse fallen an.
- Beim Dienst: nur freigegebene Angaben (vorige Folie).
- Brücke: Wie die Schlüssel geschützt sind.

Details:
Betreiber des d-you-Backends ist Common Codes (Wallet Provider), siehe Kapitel „Wer baut das?“.

Bewusst als Angaben der Bundesregierung formuliert. Die Kritik dazu kommt im Kapitel „Was wird kritisiert?“.

Drs. 21/7319, Antwort zu Frage 10b: „In diesen Komponenten werden keine Transaktions- oder Nutzungsdaten erhoben. Identitäts- und Nachweisdaten werden nicht zentral gespeichert.“ Gespeichert werden laut Antwort nur Verwaltungsdaten; sie „enthalten keine Klarnamen, keine Nachweisinhalte und keine Nutzungshistorie“. Der EUDI-Hub speichert zusätzlich die Registrierungsdaten der Dienste und Aussteller.

Sperrcode: Laut Architekturdokumentation speichert das d-you-Backend nur einen Hash davon („The WPB stores the hash of wpb_wi_revocation_secret“, Kapitel 3.1.3).

Verbindungsdaten: „Weil der Server bei jeder Nutzung des digitalen Ausweises beteiligt ist, fallen dort technische Verbindungsdaten an, etwa Zeitpunkt, pseudonyme Daten … und die IP-Adresse der Anfrage. Eine Nutzungshistorie wird nicht gespeichert.“ (eudi-wallet.gov.de, Faktencheck, 02.11.2026). Drs. 21/7319 (10b) sagt verkürzt „keine Transaktions- oder Nutzungsdaten“.

Beim Dienst (nicht mehr auf der Folie, siehe „Nur das Nötige zeigen“): Antwort zu Frage 9c. Dienste dürfen die Daten nur für den im EUDI-Hub registrierten Zweck verarbeiten; im Übrigen gilt die DSGVO.

Aussteller (Antwort zu Frage 10c) verarbeiten nur die Daten, die sie ohnehin haben, z. B. der PID-Provider die Daten aus dem Personalausweis.

QR-Code: Quellcode von d-you auf GitHub (Apps unter EUPL-1.2, Bibliotheken und Backend unter Apache-2.0, geprüft 29.11.2026). Die Architektur steht offen auf openCoDE: https://bmi.usercontent.opencode.de/eudi-wallet/wallet-development-documentation-public/latest/

Aufbewahrungs- und Löschfristen werden laut Antwort noch in den Betriebskonzepten und der Datenschutz-Folgenabschätzung festgelegt.
