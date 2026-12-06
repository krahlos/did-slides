---
layout: procon
source: Tagesspiegel Background; netzpolitik.org; Bundestag; Drs. 21/7319; Architekturdokumentation; eudi-wallet.gov.de
---
## Sicherheit

### Kritik

- Die BSI-Richtlinie für die Zertifizierung ist kurz vor dem Start noch nicht veröffentlicht
- Externe Sicherheitsfachleute für die Architektur wurden erst kurz vor dem Start gesucht
- Viele Smartphones bekommen keine aktuellen Updates

### Regierung / Projekt

- Zum Start eine Sicherheitseinschätzung, volle Zertifizierung erst mit allen Funktionen
- Angriffstests, Bug-Bounty, offener Quellcode; Start „unter Berücksichtigung eventueller Restrisiken“
- Bei bekannten Lücken bestimmter Handys werden deren Wallets gesperrt

Note:
- Drei Paare, Kritik und Antwort in derselben Zeile.
- TR-03189 = BSI-Richtlinie für die Zertifizierung: Stand 06.12.2026 keine finale Fassung.
- Zum Start nur Sicherheitseinschätzung, volle Zertifizierung später.
- Lücke einer Geräteklasse: Wallet Provider sperrt deren Wallets.

Details:
Drei Paare, jeweils Kritik und Antwort in derselben Zeile.

Antwort 1 und 2: Drs. 21/7319, Fragen 2 und 18 (Pentests: „Start der ersten Runde der Pentests im Rahmen der … BSZ (06/2026)“, Frage 2; OWASP-Audit, Bug-Bounty und offener Quellcode, Frage 18; Sicherheitseinschätzungen nach TR-03189 und TR-03107 zum Go-Live, beschleunigte Zertifizierung für App und WSCA angestrebt, volle TR-03189-Zertifizierung später; Start „unter Berücksichtigung eventueller Restrisiken“). Antwort 3: Geräteprüfung (MDVM) im d-you-Backend; bei bekannten Lücken einer Geräteklasse sperrt Common Codes als Wallet Provider (Rolle „Mobile Security Analyst“) die betroffenen Wallets (Architekturdokumentation, Kapitel 2.1, 3.1.3 und 6; Wallet Provider laut eudi-wallet.gov.de, Bug-Bounty-Meldung), siehe Folie „Wo die Schlüssel liegen und wie sie geschützt sind“.

BSI-Richtlinie TR-03189: „Eine erste Veröffentlichung … ist zum Ende dieses Jahrs geplant“ (BSI laut netzpolitik.org); Sicherheitsberatung spät ausgeschrieben (Bianca Kastl via Tagesspiegel Background und netzpolitik.org); Smartphones ohne Updates (Jiska Classen in der Anhörung). Zitat der Regierung aus Drs. 21/7319.

Gemeint ist die Technische Richtlinie TR-03189, nach der EUDI-Wallets zertifiziert werden. Bitkom kommentierte im Mai 2026 die Entwurfsfassung 0.9.1 (bitkom.org, Stellungnahme).

Geprüft 06.12.2026: Keine finale Fassung. „Aktuell ist die TR-03189 noch in Erstellung und ist daher nicht öffentlich verfügbar“ (DIF-AG-Seite auf openCoDE, Stand 19.11.2026).

Tagesspiegel Background ist hinter Bezahlschranke – nur der Anriss wurde gelesen.
