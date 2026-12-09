---
layout: diagram
source: eurosky.tech/about, /faq, /accounts/terms, /accounts/privacy, /transparency; modalfoundation.org
---
## Wie Eurosky aufgebaut ist

```mermaid
flowchart LR
  geld["<b>Förderer</b><br>über 900 Spenden,<br>Stiftungen"] -.->|finanzieren| modal["<b>Stichting Modal</b><br>gemeinnützige Stiftung,<br>Den Haag"]
  modal -->|Projekt| eurosky["<b>Eurosky</b>"]
  eurosky --> infra["<b>Infrastruktur</b><br>Relay, AppView …"]
  eurosky --> haul["<b>EU-HAUL</b><br>Umzug"]
  eurosky --> portal["<b>Portal</b><br>Konto verwalten"]
  eurosky --> mu["<b>mu</b><br>App"]
  eurosky --> konto["<b>Konto</b><br>PDS in Europa"]
  mu -.->|"nutzt noch Suche,<br>Medien, DMs"| bsky["<b>Bluesky Social PBC</b><br>Firma, USA"]
  konto -.->|"auch nutzbar in"| apps["<b>Andere Apps</b><br>Flashes, Tangled,<br>Popfeed …"]
```

Note:

- Keine Firma: Eurosky ist ein Projekt der Stiftung Modal. Sie betreibt alle Dienste und ist für die Daten verantwortlich.
- Die einzige Firma im Bild ist Bluesky: Von ihr kommen noch Suche, Medien und Direktnachrichten (Folie „Was noch von Bluesky kommt“).
- Andere Apps gehören nicht zu Eurosky. Sie nutzen nur dasselbe Konto.
- Modal hat ein zweites Projekt: die Kampagne Free Our Feeds, aus der die Stiftung entstanden ist (Folie „Free Our Feeds“).

Details:
Stiftung: „Eurosky is an initiative of Modal (Stichting Modal), a non-profit organization based in the Netherlands … Modal grew out of the Free Our Feeds campaign“ (eurosky.tech/about). Die FAQ nennt Modal „the institutional home of Eurosky“; „Eurosky is now funded through its parent organization, The Modal Foundation“. Modal wurde laut modalfoundation.org im November 2025 gegründet; Vorstand: Ivan Sigal (Vorsitz), Robin Berjon (stellv.), Sherif Elsayed-Ali (Sekretär). Heute ist auch Free Our Feeds „an initiative of the Modal Foundation“ (freeourfeeds.com).

Betrieb: Nutzungsbedingungen v1.1 (19.08.2026): Konto (PDS), Portal und mu werden „operated by Stichting Modal, a non-profit foundation“. Datenschutzerklärung v1.1: „Stichting Modal is the data controller“; EU-HAUL ist „a separate Modal product“, laut dessen Nutzungsbedingungen „provided by Stichting Modal“. Auch in App Store und Google Play ist Stichting Modal der Anbieter. Infrastruktur für Entwickler (Relay, Jetstream, PLC-Spiegel, AppView): „operated by a non-profit foundation“ (eurosky.tech/developers). Eine Firma (B. V., GmbH o. ä.) wird nirgends genannt.

Förderer (About-Seite): „900+ individual donors, Free Our Feeds, Economic Democracy Project, Sunstorm Foundation“. Dazu Partner wie SPRIND, SIDN fonds, Igalia, ZDF und Bluesky (Logos auf der About-Seite).

Bluesky: „mu currently relies on infrastructure operated by Bluesky Social, PBC“ (Transparency Centre, Stand 14.10.2026): Suche, Medienauslieferung, Direktnachrichten und Moderations-Labels; die AppView ist wählbar.

Sebastian Vogelsang ist laut About-Seite „Co-lead“ von Eurosky und hat mit Birdsong Apps GmbH auch Flashes gegründet. Eine formale Verbindung zwischen Birdsong und Eurosky nennt keine Quelle; deshalb steht Flashes nur bei den „anderen Apps“.

Geprüft 09.12.2026.
