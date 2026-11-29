---
layout: default
source: Architekturdokumentation (openCoDE); eudi-wallet.gov.de
---
## Handy weg – was nun?

- **Erst einmal geschützt**: Bildschirmsperre und Wallet-PIN sichern App und Ausweis
- **Sperren über eine Website**, mit dem Sperrcode aus der Einrichtung
- **Nach der Sperre** löscht die App ihre Daten, die Nachweise werden widerrufen
- **Neu einrichten** auf dem neuen Handy, wieder mit dem Personalausweis
- **PIN vergessen**: Ausweis in der Wallet löschen und neu ausstellen lassen

Note:
Architekturdokumentation 3.1.3 (Wallet Revocation): Der Verlust allein sei kein Sicherheitsproblem, weil die Bildschirmsperre die App und die Wallet-PIN zusätzlich den Ausweis schützt. Die Sperre ist für den Fall gedacht, dass Bildschirmsperre oder PIN bekannt sind.

Sperrcode: Wird bei der Einrichtung erzeugt. Die App bietet an, ihn zu kopieren, als PDF mit Link und QR-Code zu speichern oder im Passwortmanager abzulegen. Das d-you-Backend speichert nur einen Hash. Den Code kann man in den Einstellungen wieder anzeigen, aber derzeit nicht ändern. Wichtig fürs Publikum: Sperrcode bei der Einrichtung sicher ablegen.

Nach der Sperre: Die App bekommt das Signal, sich zu sperren und alle Daten zu löschen; Aussteller sehen den Widerruf über eine Statusliste, die übrigen Backends sperren das Konto ebenfalls.

Projektseite (eudi-wallet.gov.de/app): „Verlierst du dein Smartphone, kannst du d-you sperren und löschen. […] d-you wird dauerhaft gelöscht und kann auf einem neuen Gerät sicher neu eingerichtet werden.“

PIN vergessen oder gesperrt: Laut Architekturdokumentation (Kapitel 1 und 3.2.3) wird derzeit der Ausweis in der Wallet gelöscht; danach neue PIN festlegen und Ausweis erneut ausstellen, „e.g. using the eID Card“.

App gelöscht: Mit der App löscht das Betriebssystem auch alle Schlüssel im Sicherheitschip; Reste etwa in Backups sind damit nicht mehr lesbar (Kapitel 3.1.4).

PRÜFEN: Adresse der Sperr-Website; die Dokumentation nennt sie nicht.
