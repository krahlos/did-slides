---
layout: table
source: Architekturdokumentation; Drs. 21/7319; PC Games Hardware
---
## Welches Handy man braucht

| | Android | iOS |
| --- | --- | --- |
| System | Android 14 bis 17 | iOS 18 oder 26 |
| Schlüsselspeicher | TEE[^tee] oder StrongBox[^sb] | Secure Enclave[^se] |
| Außerdem | NFC, Internet, Bildschirmsperre | Internet, Bildschirmsperre |

**GrapheneOS, /e/OS, LineageOS**: zum Start nicht unterstützt, später laut Regierung möglich

[^tee]: Trusted Execution Environment: abgeschotteter Bereich im Prozessor
[^sb]: Eigener Sicherheitschip in manchen Android-Handys
[^se]: Sicherheitschip in iPhones

Note:
Stand Juli 2026 laut Architekturdokumentation; Mindest-Patchstände dort noch offen.

Abweichung: Die Bundesregierung nennt in Drs. 21/7319 „Android ab Version 13“ und schätzt, dass mehr als 80 Prozent der Geräte erreicht werden. PRÜFEN.

Laut derselben Antwort kein Google- oder Apple-Konto nötig, keine Play Integrity API.

Alternative Betriebssysteme: Laut Bundesregierung erreicht die Bereitstellung über Android und iOS voraussichtlich mehr als 80 Prozent der Geräte. „Weitere Betriebssysteme können zu einem späteren Zeitpunkt entweder durch die staatliche Wallet oder die Wallets alternativer Anbieter unterstützt werden.“ Ziel ist außerdem eine Bereitstellung über alternative App-Stores (Drs. 21/7319, Antwort zu Frage 20). Einen Termin gibt es nicht.

Warum es hakt: Für das Vertrauensniveau „hoch“ prüft d-you unter Android die Geräteintegrität vor allem über Android Key Attestation. GrapheneOS wird als Prüfkandidat genannt, scheitert bislang aber an den Nachweisen zur Geräteintegrität (PC Games Hardware). Zu /e/OS und LineageOS gibt es keine eigene Aussage des Projekts; nicht mehr behaupten als „zum Start nicht unterstützt“.

Widerspruch: PC Games Hardware schreibt, ob zusätzlich Play Integrity genutzt werde, sei noch offen; die Bundesregierung sagt in Drs. 21/7319, Play Integrity werde nicht eingesetzt. Die Drucksache ist die Primärquelle.

Hintergrund: Öffentliche Frage dazu im openCoDE-Repo der Architekturdokumentation (Issue #2, „Question regarding Android App Attestation“, seit 07/2025 offen, Label „has response“; die Antworten sind nur mit Anmeldung lesbar).

Brücke: Die Grünen fordern, dass die Wallet auch ohne außereuropäische Anbieter nutzbar ist, etwa auf alternativen Betriebssystemen (Folie „Die Position der Grünen“).

PRÜFEN: Erscheinungsdatum des PCGH-Artikels und ob sich der Stand zu GrapheneOS bis zum Vortrag geändert hat.

Zum Kürzen: diese Folie weglassen.
