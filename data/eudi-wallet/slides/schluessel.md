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
Auf der Folie gekürzt: Der Geräteschlüssel ist nicht auslesbar. HSM = Hardware-Sicherheitsmodule. Die zwei Faktoren gelten für jede Vorlage des Ausweises. Der Server kennt weder Namen noch Ausweisdaten.

Betreiber des d-you-Backends ist Common Codes (Wallet Provider), siehe Kapitel „Wer baut das?“.

Architektur „Signed Credential with Cloud Support“ (Variante C' aus dem Blueprint für das deutsche Ökosystem). Der Schlüsseldienst heißt „Remote WSCA“ (Wallet Secure Cryptographic Application), die HSM dahinter „Remote WSCD“.

Sicherheitschip: Hardware-backed Key Store, also TEE oder StrongBox unter Android, Secure Enclave unter iOS (Kapitel 2.1).

HSM: Cluster aus zertifizierten Standard-HSM mit gemeinsamem Hauptschlüssel. Die Schlüssel der Nutzenden verlassen das HSM nur verschlüsselt („key wrapping“) und werden nur für einen einzelnen Vorgang geladen (Kapitel 5).

Zwei Faktoren: Besitz = Schlüssel im Sicherheitschip; Wissen = Wallet-PIN. Aus der PIN leitet die App bei jeder Eingabe einen Schlüssel ab und speichert ihn nicht. Das Handy hält keine Daten, mit denen man PIN-Versuche prüfen könnte, und den Fehlversuchszähler führt der Server. Deshalb hilft es nicht, das Handy auszulesen, um die PIN zu erraten (Kapitel 5, „Protection of the Knowledge Factor“).

Pseudonym: „The RWSCA neither learns nor stores the name or any other personal attributes of the user“ (Kapitel 5).

Geräteprüfung: Ein Dienst im d-you-Backend (MDVM) prüft das Handy bei der Anmeldung auf bekannte Schwachstellen. Bei nicht behebbaren Lücken eines Gerätetyps kann Common Codes die betroffenen Wallets sperren (Kapitel 3.1.3 und 6). Brücke zur nächsten Folie.

Unterschied zur App-Sperre: Die App selbst öffnet man mit der Bildschirmsperre bzw. Biometrie; für das Vorzeigen des Ausweises fragt sie die Wallet-PIN ab (Kapitel 3.2.2, ein Mal pro Vorgang).

Stand: Version 0.20.0 der Architekturdokumentation, abgerufen 29.11.2026. PRÜFEN vor dem Vortrag, ob es eine neuere Version gibt.
