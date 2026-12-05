---
layout: default
source: Architekturdokumentation (openCoDE), v0.20.1
qr: https://bmi.usercontent.opencode.de/eudi-wallet/wallet-development-documentation-public/latest/
---
## Wo die Schlüssel liegen und wie sie geschützt sind

- **Im Handy**: Geräteschlüssel im Sicherheitschip[^chip]
- **Auf dem d‑you‑Server**: Ausweis-Schlüssel in HSM[^hsm]
- **Zwei Faktoren**: Handy und 6-stellige Wallet-PIN
- **Fehlversuche**: zählt der Server, nicht das Handy

[^chip]: Eigener, abgeschotteter Bereich im Handy-Prozessor (TEE, StrongBox, Secure Enclave)
[^hsm]: Hardware-Sicherheitsmodul: Spezialgerät, aus dem sich Schlüssel nicht auslesen lassen

Note:

- Zwei Faktoren bei jeder Vorlage des Ausweises: Schlüssel im Sicherheitschip (Besitz) und Wallet-PIN (Wissen).
- Den Fehlversuchszähler führt der Server: Handy auslesen hilft nicht beim PIN-Raten.
- Warum auf dem Server? Die Dokumentation nennt keinen ausdrücklichen Grund; nicht spekulieren (Details).
- Brücke: Geräteprüfung und Sperre betroffener Wallets.

Details:
Auf der Folie gekürzt: Der Geräteschlüssel ist nicht auslesbar. HSM = Hardware-Sicherheitsmodule. Die zwei Faktoren gelten für jede Vorlage des Ausweises.

Architektur „Signed Credential with Cloud Support“ (Variante C' aus dem Blueprint für das deutsche Ökosystem). Der Schlüsseldienst heißt „Remote WSCA“ (Wallet Secure Cryptographic Application), die HSM dahinter „Remote WSCD“.

Sicherheitschip: Hardware-backed Key Store, also TEE oder StrongBox unter Android, Secure Enclave unter iOS (Kapitel 2.1).

HSM: Cluster aus zertifizierten Standard-HSM mit gemeinsamem Hauptschlüssel. Die Schlüssel der Nutzenden verlassen das HSM nur verschlüsselt („key wrapping“) und werden nur für einen einzelnen Vorgang geladen (Kapitel 5).

Zwei Faktoren: Besitz = Schlüssel im Sicherheitschip; Wissen = Wallet-PIN. Aus der PIN leitet die App bei jeder Eingabe einen Schlüssel ab und speichert ihn nicht. Das Handy hält keine Daten, mit denen man PIN-Versuche prüfen könnte, und den Fehlversuchszähler führt der Server. Deshalb hilft es nicht, das Handy auszulesen, um die PIN zu erraten (Kapitel 5, „Protection of the Knowledge Factor“).

Pseudonym: „The RWSCA neither learns nor stores the name or any other personal attributes of the user“ (Kapitel 5). Verbindungsdaten wie Zeitpunkt und IP-Adresse stehen auf der Folie „Was wo gespeichert wird“.

Warum der Ausweis-Schlüssel auf dem Server liegt: Die Architekturdokumentation (v0.20.0 und v0.20.1) begründet das nicht ausdrücklich (geprüft 5.12.2026). Belegt ist nur: Der Ausweis setzt die höchste Schutzstufe für Schlüsselspeicher und Nutzerprüfung voraus (Wert „iso_18045_high“ in der Wallet Trust Evidence, Kapitel 5), und die Architektur heißt „Signed Credential with Cloud Support“ (Kapitel 1). Nicht behaupten, Handys seien dafür zu unsicher.

Geräteprüfung: Ein Dienst im d-you-Backend (MDVM) prüft das Handy bei der Anmeldung auf bekannte Schwachstellen. Bei bekannten Lücken einer Geräteklasse kann Common Codes als Wallet Provider (Rolle „Mobile Security Analyst“, Kapitel 2.1) die betroffenen Wallets sperren (Kapitel 3.1.3 und 6). Brücke zur nächsten Folie.

Unterschied zur App-Sperre: Die App selbst öffnet man mit der Bildschirmsperre bzw. Biometrie; für das Vorzeigen des Ausweises fragt sie die Wallet-PIN ab, ein Mal pro Vorgang (Kapitel 3.1.1, 3.1.3 und 5). In der App heißt die Wallet-PIN „Digitaler-Ausweis-Code“ (Faktencheck).

Geprüft 5.12.2026 (Redaktionsschluss): Neueste Version ist v0.20.1 (Tag vom 04.12.2026, openCoDE). Sie ergänzt Antwortsignaturen, die Zerlegung und zwei PKIs; die Aussagen auf den Folien bleiben gleich. Die Website „latest“ zeigte am 5.12. noch v0.20.0.
