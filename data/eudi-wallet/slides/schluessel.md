---
layout: default
source: Architekturdokumentation (openCoDE), v0.20.0
qr: https://bmi.usercontent.opencode.de/eudi-wallet/wallet-development-documentation-public/latest/
---
## Wo die Schlüssel liegen

- **Im Handy**: Geräteschlüssel im Sicherheitschip[^chip]
- **Im d‑you‑Backend**: Ausweis-Schlüssel in HSM[^hsm]
- **Zwei Faktoren**: Handy und 6-stellige PIN
- **Fehlversuche zählt der Server**
- **Der Server kennt nur ein Pseudonym**

[^chip]: Eigener, abgeschotteter Bereich im Handy-Prozessor (TEE, StrongBox, Secure Enclave)
[^hsm]: Hardware-Sicherheitsmodul: Spezialgerät, aus dem sich Schlüssel nicht auslesen lassen

Note:

- Zwei Faktoren bei jeder Vorlage des Ausweises: Schlüssel im Sicherheitschip (Besitz) und Wallet-PIN (Wissen).
- Den Fehlversuchszähler führt der Server: Handy auslesen hilft nicht beim PIN-Raten.
- Der Server kennt keine Namen, sieht aber Verbindungsdaten wie Zeitpunkt und IP-Adresse.
- Brücke: Geräteprüfung und Sperre betroffener Wallets.

Details:
Auf der Folie gekürzt: Der Geräteschlüssel ist nicht auslesbar. HSM = Hardware-Sicherheitsmodule. Die zwei Faktoren gelten für jede Vorlage des Ausweises. Der Server kennt weder Namen noch Ausweisdaten.

Betreiber des d-you-Backends ist Common Codes (Wallet Provider), siehe Kapitel „Wer baut das?“.

Architektur „Signed Credential with Cloud Support“ (Variante C' aus dem Blueprint für das deutsche Ökosystem). Der Schlüsseldienst heißt „Remote WSCA“ (Wallet Secure Cryptographic Application), die HSM dahinter „Remote WSCD“.

Sicherheitschip: Hardware-backed Key Store, also TEE oder StrongBox unter Android, Secure Enclave unter iOS (Kapitel 2.1).

HSM: Cluster aus zertifizierten Standard-HSM mit gemeinsamem Hauptschlüssel. Die Schlüssel der Nutzenden verlassen das HSM nur verschlüsselt („key wrapping“) und werden nur für einen einzelnen Vorgang geladen (Kapitel 5).

Zwei Faktoren: Besitz = Schlüssel im Sicherheitschip; Wissen = Wallet-PIN. Aus der PIN leitet die App bei jeder Eingabe einen Schlüssel ab und speichert ihn nicht. Das Handy hält keine Daten, mit denen man PIN-Versuche prüfen könnte, und den Fehlversuchszähler führt der Server. Deshalb hilft es nicht, das Handy auszulesen, um die PIN zu erraten (Kapitel 5, „Protection of the Knowledge Factor“).

Pseudonym: „The RWSCA neither learns nor stores the name or any other personal attributes of the user“ (Kapitel 5). Aber: Bei jeder Nutzung des Ausweises fallen auf dem Server Verbindungsdaten an, „etwa Zeitpunkt, pseudonyme Daten … und die IP-Adresse der Anfrage. Eine Nutzungshistorie wird nicht gespeichert.“ (eudi-wallet.gov.de, Faktencheck, 02.11.2026)

Geräteprüfung: Ein Dienst im d-you-Backend (MDVM) prüft das Handy bei der Anmeldung auf bekannte Schwachstellen. Bei bekannten Lücken einer Geräteklasse kann Common Codes als Wallet Provider (Rolle „Mobile Security Analyst“, Kapitel 2.1) die betroffenen Wallets sperren (Kapitel 3.1.3 und 6). Brücke zur nächsten Folie.

Unterschied zur App-Sperre: Die App selbst öffnet man mit der Bildschirmsperre bzw. Biometrie; für das Vorzeigen des Ausweises fragt sie die Wallet-PIN ab, ein Mal pro Vorgang (Kapitel 3.1.1, 3.1.3 und 5). In der App heißt die Wallet-PIN „Digitaler-Ausweis-Code“ (Faktencheck).

Geprüft 30.11.2026: Version 0.20.0 (Tag vom 27.11.2026) ist die neueste Version der Architekturdokumentation (openCoDE, Tags). Am Vortragstag noch einmal ansehen.
