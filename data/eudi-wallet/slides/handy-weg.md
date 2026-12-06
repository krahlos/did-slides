---
layout: default
source: Architekturdokumentation (openCoDE); eudi-wallet.gov.de; d-you.gov.de (FAQ)
qr: https://d-you.gov.de/handy-verloren
---
## Handy weg – was nun?

- **Erst einmal geschützt**: Bildschirmsperre und Wallet-PIN sichern App und Ausweis
- **Sperren**: auf der Löschseite (QR-Code), mit dem Löschschlüssel aus der Einrichtung
- **Nach der Sperre**: Die App löscht alle Nachweise, der Ausweis wird ungültig, andere Aussteller entscheiden selbst, was dann mit ihren Nachweisen geschieht
- **Neu einrichten**: auf dem neuen Handy, wieder mit dem Personalausweis
- **PIN vergessen**: Ausweis in der Wallet löschen und neu ausstellen lassen

Note:

- Pflicht ist die Sperre nur für den Ausweis; andere Aussteller entscheiden selbst.
- Verlust allein ist kein Sicherheitsproblem: Bildschirmsperre und Wallet-PIN schützen.
- Ans Publikum: Löschschlüssel bei der Einrichtung sicher ablegen, getrennt vom Handy. Löschseite per QR-Code; ist vor dem Start noch offline (404).
- Nach der Sperre wird der Ausweis nicht mehr anerkannt; die App löscht sich, spätestens nach einem Monat.
- PIN vergessen: Ausweis neu ausstellen, z. B. mit der eID-Karte.

Details:
Architekturdokumentation 3.1.3 (Wallet Revocation): Der Verlust allein sei kein Sicherheitsproblem, weil die Bildschirmsperre die App und die Wallet-PIN zusätzlich den Ausweis schützt. Die Sperre ist für den Fall gedacht, dass Bildschirmsperre oder PIN bekannt sind.

Sperrcode: Wird bei der Einrichtung erzeugt. Die App bietet an, ihn zu kopieren, als PDF mit Link und QR-Code zu speichern oder im Passwortmanager abzulegen. Das d-you-Backend speichert nur einen Hash. Den Code kann man in den Einstellungen wieder anzeigen, aber derzeit nicht ändern. Wichtig fürs Publikum: Sperrcode bei der Einrichtung sicher ablegen.

Nach der Sperre: Pflicht ist der Widerruf nur für den Ausweis („mandatory for the PID Providers“, Kapitel 3.1.3); laut Faktencheck (eudi-wallet.gov.de, 02.11.2026) werden „der digitale Ausweis und besonders kritische Nachweise aus dieser Wallet nicht mehr anerkannt“. Die App löscht beim nächsten Start, wenn Mitteilungen erlaubt sind, „sonst … beim nächsten Versuch, den Ausweis zu teilen, spätestens aber nach einem Monat“ (Faktencheck). Technisch: Die App bekommt das Signal, sich zu sperren und alle Daten zu löschen; Aussteller sehen den Widerruf über eine Statusliste, die übrigen Backends sperren das Konto ebenfalls.

Projektseite (eudi-wallet.gov.de/app): „Verlierst du dein Smartphone, kannst du d-you sperren und löschen. […] d-you wird dauerhaft gelöscht und kann auf einem neuen Gerät sicher neu eingerichtet werden.“

PIN vergessen oder gesperrt: Laut Architekturdokumentation (Kapitel 1 und 3.2.3) wird derzeit der Ausweis in der Wallet gelöscht; danach neue PIN festlegen und Ausweis erneut ausstellen, „e.g. using the eID Card“.

App gelöscht: Mit der App löscht das Betriebssystem auch alle Schlüssel im Sicherheitschip; Reste etwa in Backups sind damit nicht mehr lesbar (Kapitel 3.1.4).

Löschseite: d‑you.gov.de/handy-verloren. Die offizielle FAQ (d-you.gov.de/faq, Stand 06.12.2026) nennt sie: „Gehe dazu auf die Löschseite: www.d-you.gov.de/handy-verloren. Dafür brauchst du deinen Löschschlüssel.“ Die Adresse steht auch im App-Quellcode (github.com/german-national-wallet/de-eudi-wallet-android, resources-logic/src/main/res/values-de/string_figma.xml). Geprüft 06.12.2026: Die Seite gibt vor dem Start noch 404 zurück. Öffentlich heißt der Sperrcode „Löschschlüssel“ (App, FAQ, Faktencheck). Laut FAQ wird gelöscht, sobald die App die Push-Mitteilung empfängt oder das nächste Mal startet; der Faktencheck nennt zusätzlich „spätestens aber nach einem Monat“.
