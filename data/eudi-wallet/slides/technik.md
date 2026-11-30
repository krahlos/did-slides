---
layout: table
source: Architekturdokumentation v0.20.0; Drs. 21/7319; eudi-wallet.gov.de (FAQ)
---
## Welches Handy man braucht

| | Android | iOS |
| --- | --- | --- |
| System | Android ab 14 | iOS ab 26.4 |
| Schlüsselspeicher | TEE[^tee] oder StrongBox[^sb] | Secure Enclave[^se] |
| Außerdem | NFC, Internet, Bildschirmsperre | NFC, Internet, Bildschirmsperre |

**GrapheneOS, /e/OS, LineageOS**: zum Start nicht unterstützt, Unterstützung wird geprüft

[^tee]: Trusted Execution Environment: abgeschotteter Bereich im Prozessor
[^sb]: Eigener Sicherheitschip in manchen Android-Handys
[^se]: Sicherheitschip in iPhones

Note:

- Mindestens Android 14 bzw. iOS 26.4, NFC nötig.
- Kein Google- oder Apple-Konto, keine Play Integrity API.
- GrapheneOS und andere alternative Systeme zum Start nicht unterstützt; „wird geprüft“, kein Termin.
- Brücke: Forderung der Grünen (Folie „Die Position der Grünen“). Zum Kürzen: Folie weglassen.

Details:
Stand: Architekturdokumentation v0.20.0 (27.11.2026), Kapitel 2.5: „Android 14 or later“, „iOS 26.4 or later … required to comply with BSI TLS requirements“, Sicherheitspatches „not older than 7 months“ (seit v0.19.0 vom 09.11.2026). NFC gilt für beide Systeme (eID-Karte lesen).

Geprüft 30.11.2026: Drs. 21/7319 (Frage 20, Juli 2026) nennt noch „Android (ab Version 13) und iOS (ab Version 18)“ und schätzt dafür mehr als 80 Prozent der Geräte. Die neuere Architekturdokumentation gilt; für die neuen Mindestversionen gibt es keine Schätzung.

Laut Antwort zu Frage 21 kein Google- oder Apple-Konto nötig, keine Play Integrity API. Die Architekturdokumentation hat Play Integrity mit v0.15.0 (21.08.2026) entfernt: „remove Play Integrity from the MDVM, Android Key Attestation and RASP remain“.

Alternative Betriebssysteme: Laut Bundesregierung erreicht die Bereitstellung über Android und iOS voraussichtlich mehr als 80 Prozent der Geräte. „Weitere Betriebssysteme können zu einem späteren Zeitpunkt entweder durch die staatliche Wallet oder die Wallets alternativer Anbieter unterstützt werden.“ Ziel ist außerdem eine Bereitstellung über alternative App-Stores (Drs. 21/7319, Antwort zu Frage 20). Einen Termin gibt es nicht.

Warum es hakt: Für das Vertrauensniveau „hoch“ prüft d-you unter Android die Geräteintegrität vor allem über Android Key Attestation. Die FAQ (eudi-wallet.gov.de) sagt: „Parallel dazu wird geprüft, ob die EUDI-Wallet künftig auch auf alternativen Betriebssystemen (z.B.: GrapheneOS) betrieben werden kann.“ Voraussetzung sind Nachweise zur Geräteintegrität. heise (16.11.2026, Presse): Die Entwickler planen Support für Android-Custom-ROMs, je Distribution mit eigener Sicherheitsanalyse. PC Games Hardware (11.09.2026, Presse) schrieb, GrapheneOS scheitere bislang an diesen Nachweisen. Zu /e/OS und LineageOS gibt es keine eigene Aussage des Projekts; nicht mehr behaupten als „zum Start nicht unterstützt“.

Veraltet: Die FAQ und PC Games Hardware (11.09.2026) nennen Play Integrity noch als „optionale Ergänzung“, die geprüft werde. Drucksache und Architekturdokumentation sind neuer bzw. primär: Play Integrity wird nicht eingesetzt.

Hintergrund: Öffentliche Frage dazu im openCoDE-Repo der Architekturdokumentation (Issue #2, „Question regarding Android App Attestation“, seit 07/2025 offen, Label „has response“; die Antworten sind nur mit Anmeldung lesbar).

Brücke: Die Grünen fordern, dass die Wallet auch ohne außereuropäische Anbieter nutzbar ist, etwa auf alternativen Betriebssystemen (Folie „Die Position der Grünen“).

Geprüft 30.11.2026: PCGH-Artikel vom 11.09.2026 (Sven Bauduin). Zu GrapheneOS gibt es keine Zusage, nur „wird geprüft“ (FAQ).

Zum Kürzen: diese Folie weglassen.
