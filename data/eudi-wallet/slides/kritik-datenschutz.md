---
layout: procon
source: netzpolitik.org; vzbv; heise; Bundestag; Drs. 21/7319; Drs. 21/8625; ARF
---
## Datenschutz

### Kritik

- Signierte Daten bleiben auch beim Dienst lange als echt nachweisbar, wertvoll für Datenhandel
- Zum Start keine Pseudonyme und kein Zero-Knowledge-Altersnachweis
- Niemand prüft vorab, ob die abgefragten Daten nötig sind

### Regierung / Projekt

- Ohne Signatur wüsste der Aussteller bei jeder Nutzung, wer sich wann ausweist; das BSI hat zugestimmt
- Die EU-Vorgaben fehlen noch; Nachlieferung Schritt für Schritt
- Eine Prüfung, ob Daten nötig sind, sieht das EU-Recht nicht vor

Note:
- Drei Paare, Kritik und Antwort in derselben Zeile.
- Signierte Daten: Alternative „authentifizierter Kanal“ hätte den Aussteller in jede Nutzung eingebunden (Person und Zeitpunkt). Architekturentscheidung des BMI, „unter Zustimmung des BSI“.
- EU-Bauplan (ARF 3.0.0) sieht für die PID nur signierte Daten vor; Italien, Niederlande, Dänemark ebenso. Kein Argument der Regierung, nur zur Einordnung.
- Pseudonyme und Zero-Knowledge-Proof fehlen zum Start; Bundestag fordert Nachlieferung.
- Registrierung: „Cookie-Banner 2.0“; eine Angemessenheitsprüfung sieht das EU-Recht nicht vor.

Details:
Drei Paare, jeweils Kritik und Antwort in derselben Zeile.

1. Signierte Daten: Kritik laut netzpolitik.org von BSI, BfDI und Forschenden, dazu ein Gutachten für den vzbv. Gegenposition aus Drs. 21/7319: Ein „authentifizierter Kanal“ würde den Aussteller bei jeder Nutzung einbinden; Architekturentscheidung des BMI nach Optionsanalyse von Fachleuten „aus SPRIND, BSI, BMI und BfDI“, „unter Zustimmung des BSI“. Das Datum Oktober 2024 nennt netzpolitik.org, nicht die Drucksache. netzpolitik.org zur Kritik: signierte Daten seien „quasi ein Echtheitssiegel – auch lange nach der Übermittlung“.

Einordnung (eigene Recherche, kein Argument der Regierung): Der technische Bauplan der EU, das Architecture and Reference Framework (ARF 3.0.0), sieht für die PID signierte Daten vor. Der Dienst „verifies the signature over the PID or attestation“ (Kapitel 6, Trust Model); für mdoc verlangt Annex 2.02, Anforderung PID_08, die Angaben „as issuer-signed data elements“. Einen authentifizierten Kanal beschreibt der ARF nicht. Schon das vzbv-Gutachten (Defendo IT, 22.11.2024, Kap. 9.5) stellte fest, dass der Kanal nicht ARF-konform umsetzbar ist. Andere Staaten setzen laut eigener Dokumentation ebenfalls auf signierte Nachweise: Italien (IT-Wallet, SD-JWT VC und mdoc; Signaturprüfung, Spezifikation 1.4.7), Niederlande (NL Wallet, SD-JWT), Dänemark (AltID, mdoc mit vom Aussteller signiertem „Mobile Security Object“). Der ARF ist kein Gesetz, aber Grundlage der Durchführungsrechtsakte: nicht „EU-Richtlinie“ nennen.

2. Pseudonyme und Zero-Knowledge-Proofs: Kritik von Grünen (Drs. 21/8624), Linken (Drs. 21/8625, Nr. 5a), vzbv („datensparsame Altersverifikation“) und BfDI. Die Regierung sagt, Nachweise könnten über selektive Freigabe und Einmal-Nachweise „auch anonym mit Relying Parties geteilt werden“ (Drs. 21/7319, Frage 9d); ein Zero-Knowledge-Proof fehlt zum Start. Der BfDI-Vertreter wies in der Anhörung am 06.10.2026 darauf hin, dass die erste Version nicht alle eIDAS-Funktionen erfüllt. Gegenposition: EU-Spezifikationen fehlen (Drs. 21/7319); der Bundestag hat per Entschließung gefordert, die Pseudonymfunktion schnellstmöglich nachzuliefern.

3. Registrierung: Kritik von Bianca Kastl (Anhörung) und vzbv (Stellungnahme, S. 6/7): „Cookie-Banner 2.0“. heise: „bislang noch niemand vorab prüft … die Datenminimierung der DSGVO greift erst im Nachhinein“. Gegenposition aus Drs. 21/7319: Die Registrierung prüft Identität und Angaben des Dienstes; eine Angemessenheitsprüfung sieht das EU-Recht nicht vor.
