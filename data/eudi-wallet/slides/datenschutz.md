---
layout: table
source: Drs. 21/7319, Antwort zu Frage 9 und 10; Architekturdokumentation; eudi-wallet.gov.de (Faktencheck)
qr: https://github.com/german-national-wallet
---
## Was wo gespeichert wird

| Wo | Was |
| --- | --- |
| Handy | Ausweis, Nachweise, Protokoll |
| d‑you‑Server | Pseudonyme Kennung, Status, Prüfsumme des Sperrcodes, Gerätemodell, Versionen; bei Ausweisnutzung Zeit und IP-Adresse |

**Keine zentrale Speicherung** von Ausweisdaten, Nachweisen oder Nutzungsverlauf

Note:

- Als Angaben der Bundesregierung formulieren; Kritik im Kapitel „Was wird kritisiert?“.
- Keine zentrale Speicherung von Identitäts- und Nachweisdaten, keine Nutzungshistorie.
- Aber: Verbindungsdaten wie Zeitpunkt und IP-Adresse fallen an.
- Frage „Sieht der Server, wo ich mich ausweise?“: Der Schlüsseldienst unterschreibt nur eine Prüfsumme und kennt den Inhalt nicht (Details).
- Beim Dienst: nur freigegebene Angaben (vorige Folie).
- Brücke: Wie die Schlüssel geschützt sind.

Details:
Betreiber des d-you-Backends ist Common Codes (Wallet Provider), siehe Kapitel „Wer baut d-you?“.

Bewusst als Angaben der Bundesregierung formuliert. Die Kritik dazu kommt im Kapitel „Was wird kritisiert?“.

Drs. 21/7319, Antwort zu Frage 10b: „In diesen Komponenten werden keine Transaktions- oder Nutzungsdaten erhoben. Identitäts- und Nachweisdaten werden nicht zentral gespeichert.“ Gespeichert werden laut Antwort nur Verwaltungsdaten; sie „enthalten keine Klarnamen, keine Nachweisinhalte und keine Nutzungshistorie“. Der EUDI-Hub speichert zusätzlich die Registrierungsdaten der Dienste und Aussteller.

Sperrcode: Laut Architekturdokumentation speichert das d-you-Backend nur einen Hash davon („The WPB stores the hash of wpb_wi_revocation_secret“, Kapitel 3.1.3).

Verbindungsdaten: „Weil der Server bei jeder Nutzung des digitalen Ausweises beteiligt ist, fallen dort technische Verbindungsdaten an, etwa Zeitpunkt, pseudonyme Daten … und die IP-Adresse der Anfrage. Eine Nutzungshistorie wird nicht gespeichert.“ (eudi-wallet.gov.de, Faktencheck, 02.11.2026). Drs. 21/7319 (10b) sagt verkürzt „keine Transaktions- oder Nutzungsdaten“.

Beim Dienst (nicht mehr auf der Folie, siehe „Nur das Nötige zeigen“): Antwort zu Frage 9c. Dienste dürfen die Daten nur für den im EUDI-Hub registrierten Zweck verarbeiten; im Übrigen gilt die DSGVO.

Aussteller (Antwort zu Frage 10c) verarbeiten nur die Daten, die sie ohnehin haben, z. B. der PID-Provider die Daten aus dem Personalausweis.

QR-Code: Quellcode von d-you auf GitHub (Apps unter EUPL-1.2, Bibliotheken und Backend unter Apache-2.0, geprüft 29.11.2026). Die Architektur steht offen auf openCoDE: https://bmi.usercontent.opencode.de/eudi-wallet/wallet-development-documentation-public/latest/

Sieht der Server den Dienst? Beim Vorzeigen des Ausweises schickt die App dem Schlüsseldienst (Remote WSCA) nur eine Prüfsumme; er signiert sie „without knowing the payload“ (Architekturdokumentation v0.20.0, unverändert in v0.20.1, 3.2.2, Schritt 020–026). Er „learns nothing about the user and the use of its keys beyond what the authentication requires“ (Kapitel 5). Geprüft 5.12.2026. Nicht auf alle Server von d-you verallgemeinern: Zeit und IP-Adresse fallen trotzdem an (Faktencheck).

Aufbewahrungs- und Löschfristen werden laut Antwort noch in den Betriebskonzepten und der Datenschutz-Folgenabschätzung festgelegt.
