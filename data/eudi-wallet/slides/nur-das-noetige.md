---
layout: default
source: Drs. 21/7319; eudi-wallet.gov.de; Architekturdokumentation
---
## Nur das Nötige zeigen

- **Selektive Offenlegung**: Der Dienst bekommt nur die Angaben, die er anfragt und die man freigibt
- **Abgleich mit der Registrierung**: Fragt ein Dienst mehr als registriert, lehnt die Wallet ab
- **Einmal-Nachweise**[^einmal]: Wegwerf-Kopien mit je eigener Signatur, zwei Abfragen lassen sich darüber nicht verknüpfen
- **Protokoll in der App**: Wer wann was abgefragt hat
- **Zero-Knowledge-Proof**: Der Dienst sieht gar keine Signatur, zum Start noch nicht dabei

[^einmal]: Die Wallet erhält von jedem Nachweis ein Bündel Kopien mit je eigener Signatur des Ausstellers und nutzt jede Kopie nur einmal. Wer seinen Namen teilt, bleibt über den Namen erkennbar.

Note:

- Selektive Freigabe: nur die angefragten Felder. Einmal-Nachweise: Bündel von Kopien, jede mit eigener Signatur, jede nur einmal genutzt.
- Grenze: Wer den Namen teilt, bleibt über den Namen erkennbar.
- Der Registrar prüft nicht, ob die Angaben nötig sind (Folie „Datenschutz“).
- Einmal-Nachweise verstecken die Signatur nicht, sie machen sie nur jedes Mal anders. ZKP zeigt gar keine; zum Start noch nicht, kein Termin.
- Bündelgröße und Nachladen: in keiner Quelle, keine Zahl nennen.

Details:
Drs. 21/7319, Antwort zu Frage 9: „Datenminimierung wird über Selektive Freigabe erreicht. Die Nichtverknüpfbarkeit wird über Einmal-Nachweise (im Kontext der Ausstellung eines Bündels von Einmal-Nachweisen) erreicht.“ Technisch: Die Wallet erhält einen ganzen Satz Nachweise („batch issuance“) und nutzt jeden nur einmal („one-time policy“, Architekturdokumentation 3.2.2).

Einschränkung: Die Projektseite sagt, zwei Antworten seien nicht verknüpfbar, „sofern die Attribute es nicht zulassen“. Wer seinen Namen teilt, ist über den Namen wiedererkennbar. Die Einmal-Nachweise verhindern nur die Verknüpfung über die Signatur.

Registrierung: Dienste müssen im EUDI-Hub ihren Zweck und die Datenfelder angeben; die Wallet gleicht jede Anfrage damit ab (Projektseite). Ob die Angaben nötig sind, prüft der Registrar nicht; dafür ist der Dienst selbst verantwortlich (Drs. 21/7319, Frage 15b/c) – dazu die Folie „Datenschutz“ im Kapitel „Was wird kritisiert?“.

Protokoll („Dashboard“): Liste aller Vorgänge und Dienste. Laut Architekturdokumentation (Kapitel 1) kann man von dort einen Dienst bei der zuständigen Datenschutzaufsicht melden.

Zero-Knowledge-Proofs „stehen zum Start der staatlichen EUDI-Wallet noch nicht zur Verfügung, da hierzu noch Abstimmungen auf europäischer Ebene geführt werden“ (Drs. 21/7319, Frage 9). Ein Termin wird nicht genannt.
