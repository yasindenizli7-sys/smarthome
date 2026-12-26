# Flatwhite DE

[![Prüfen](https://github.com/yasindenizli7-sys/smarthome/actions/workflows/ci.yml/badge.svg)](https://github.com/yasindenizli7-sys/smarthome/actions/workflows/ci.yml)

Deutsche Fassung von [Flatwhite](https://github.com/flatwhiteflow/flatwhite-ha) (MIT, © 2026 Fabio Petriccione) für Home Assistant, erweitert um:

- **Komplett deutsche Oberfläche**: Datum, Zahlen mit Komma und alle Texte
- **Heizung** mit Ventilöffnung (`valve:`) und Luftfeuchte pro Thermostat
- **Boiler-Karte** (`boiler:`): Temperaturring, Komforttemperatur, *Jetzt aufheizen*, *Stopp*, *Sparautomatik* und Monatskosten
- **Eingangs-Karte** (`doors:`): Kamerabild, das sich alle 15 s erneuert (nur solange die Karte zu sehen ist, mit Alter im Bild), Live-Bild direkt in der Karte per Tippen (endet nach 2 Min. von selbst), letzte Klingel und *Tür öffnen*, das zur Sicherheit zweimal angetippt werden muss. Liefert eine Kamera keine Standbilder (z. B. Ring ohne Abo), steht dort *Live ansehen*; nach einem selbst geöffneten Live-Bild bleibt dessen letztes Bild als Standbild stehen (mit Alter, nur im Browser dieses Geräts gespeichert). Es wird nie von selbst ein Live-Bild gestartet
- **Geräte-Karte** (`appliances:`): Leistung, Läuft/Ruht, Monatsverbrauch mit Kosten und *Haus heute* (Tagesverbrauch seit 0 Uhr)
- **Steuerungs-Karte** (`controls:`): Schalter, +/−-Regler und Auswahlen pro Raum, wichtige Schalter mit Doppeltipp (`confirm: true`)
- **Lichtfenster**: Antippen des Lichtnamens (Raumlicht-Kachel oder Steuerungs-Zeile) öffnet Helligkeit, Weißton von warm bis kalt mit *Warm/Neutral/Kalt* und acht Farbtasten; was die Lampe nicht kann, fehlt. *Alle Einstellungen* führt ins Home-Assistant-Fenster
- **Aufheizen** (`warmup:`): Anstieg der letzten Stunde je Raum, Verlauf über 1–24 h mit Ziel, geschätzte Zielzeit, *Fenster offen?* bei schnellem Temperatursturz (helles Band in der Kurve) und ein Rückblick auf das letzte Aufheizen mit Dauer und °C pro Stunde
- **Heizungs-Abgleich** (`balance:`): Ampel je Raum mit Ventil und Voreinstellung. Wertet die letzten 48 h aus und klammert Aufholphasen aus (nach dem Lüften, nach dem Hochstellen, morgens nach der Nachtpause): Ein offenes Ventil beim Aufholen ist kein Abgleich-Fehler. Ziele über dem Raum-Soll der Therme werden nur bis dahin gewertet; aus dem Verlauf lernt die Karte, wie warm ein Raum mit ganz offenem Ventil höchstens wird, und bewertet erst ab der letzten Änderung an Voreinstellung oder Heizkurve
- **Systemstatus** (`health:`): prüft alle Entitäten des Dashboards auf Erreichbarkeit, zeigt schwache Batterien, wartende Updates, das letzte Backup und Einträge, die es in HA nicht mehr gibt; bei echten Problemen bekommt der Raum in der Leiste einen roten Punkt
- „Gerade los“ zeigt auch *Es klingelt* und *Boiler heizt*

## Installation über HACS

1. HACS → ⋮ → **Benutzerdefinierte Repositories** → URL dieses Repos, Typ **Dashboard**
2. „Flatwhite DE“ suchen → **Herunterladen**
3. Im Dashboard eine Karte `type: custom:flatwhite-home-card` anlegen

Ohne weitere Angaben findet die Karte Räume, Lichter, Medien, Heizung, Kameras, Strom, Wetter und Geräte selbst. Was sie darüber hinaus erkennt (Warmwasser, Klingel und Tür, Kalender, Spielkonsolen, Fernbedienung, Systemstatus), schlägt der **Einrichtungsassistent** vor: Admins sehen in der Übersicht „Neu gefunden“, wählen per Häkchen aus und tippen *Übernehmen*. Gespeichert wird in genau diese Karte; vorhandene Einstellungen werden nie überschrieben. Bei YAML-Dashboards (oder mehreren Flatwhite-Karten) zeigt der Assistent den Text zum Einfügen. *Später* blendet den Hinweis aus, bis etwas Neues dazukommt.

## Zusätzliche Optionen (Auszug)

```yaml
type: custom:flatwhite-home-card
backdrop: onyx         # Standard-Look: onyx (schwarz, champagner), stone, coffee oder sky
telemetry: true        # Messwerte unter der Begrüßung (Leistung, heute, innen, außen, nächster Termin)
effects: reduced       # optional: matte Flächen ohne Linse, Lichtschein und Einblend-Unschärfe – für schwache Tablets
daily: https://example.com   # optional: Seite mit latest.webp + history.json für das Tagesbild im Fernseher
tv_caption: Two of a Kind    # optional: Untertitel unter dem Tagesbild; "" (oder false) blendet ihn aus.
                             # Fehlt er, gilt der Titel aus history.json/latest.json – sonst keiner.
include_light_groups: true   # optional: Lichtgruppen mit erkennen (einzelne in „Anpassen“ wieder ausblenden)
include_hidden_lights: true  # optional: auch in HA ausgeblendete Lichter erkennen
agenda:                # Termine aus HA-Kalendern, z. B. iCloud über CalDAV
  room: home
  days: 14
  calendars:
    - entity: calendar.privat
    - entity: calendar.arbeit
      name: Arbeit
boiler:
  entity: water_heater.boiler
  room: kuche
  heating: binary_sensor.boiler_heizt
  power: sensor.boiler_leistung
  energy: sensor.boiler_monat
  price: input_number.strompreis
  boost: input_button.boiler_aufheizen
  stop: input_button.boiler_stopp
  auto: input_boolean.boiler_sparautomatik
  comfort: input_number.boiler_komfort
doors:
  room: eingang
  doors:
    - name: Haustür
      camera: camera.haustur
      open: button.tur_offnen
      ring: event.haustur_klingeln
      motion: event.haustur_bewegung          # optional
      ring_photo: camera.haustur_klingeln     # optional: gespeichertes Foto (z. B. Local File)
      motion_photo: camera.haustur_bewegung   # optional
      refresh: 15                             # optional: Standbild alle 15 s (0 = nur beim Öffnen)
      still: camera.haustur_snapshot          # optional: eigene Standbild-Kamera (z. B. ring-mqtt), Live bleibt `camera`
appliances:
  room: kuche
  price: input_number.strompreis
  total: sensor.haus_leistung
  today: sensor.haus_energie
  devices:
    - name: Kühlschrank
      icon: mdi:fridge-outline
      power: sensor.kuhlschrank_leistung
      energy: sensor.kuhlschrank_monat
controls:
  - room: bad          # oder home = nur Übersicht
    title: Bad
    items:
      - entity: input_number.bad_wunschtemperatur
      - entity: switch.kuhlschrank
        confirm: true
cards:                 # beliebige HA-Karte einbetten
  - room: wohnzimmer
    title: Fernbedienung
    icon: mdi:remote-tv
    card:
      type: custom:philips-tv-remote
      entity: media_player.fernseher
      remote: remote.fernseher
climate:
  - entity: climate.wohnzimmer
    name: Wohnzimmer
    room: wohnzimmer
    valve: sensor.wohnzimmer_ventil
warmup:                # Aufheizen: Anstieg der letzten Stunde, Verlauf mit Ziel und geschätzte Zielzeit
  room: heizung
  wide: true
  hours: 3             # Zeitraum der Kurve beim ersten Öffnen: 1, 3, 6 oder 12
  schedule: binary_sensor.heizzeit_therme   # optional: Heizpause der Therme im Kopf anzeigen
  cap: input_number.heizkurve_raum_soll     # optional: Zielzeit höchstens bis zum Raum-Soll der Therme
  rooms:
    - name: Wohnzimmer
      temperature: sensor.wohnzimmer_temperatur   # Verlauf kommt aus der HA-Historie
      climate: climate.wohnzimmer                 # Ziel
      valve: sensor.wohnzimmer_ventil             # optional
balance:               # Heizungs-Abgleich: bewertet ruhige Heizzeit der letzten 48 h
  room: heizung
  outside: weather.home
  schedule: binary_sensor.heizzeit_therme   # Heizzeit der Therme: Pause und Anlaufen werden nicht gewertet
  curve:               # Heizkurve als Notiz (HA steuert die Therme nicht)
    slope: input_number.heizkurve_neigung
    level: input_number.heizkurve_niveau
    room: input_number.heizkurve_raum_soll    # Raum-Soll: Ziele darüber werden nur bis hierhin gewertet (cap: false schaltet das ab)
    changed: input_datetime.heizkurve_geandert   # ab hier wird neu bewertet
  rooms:
    - name: Wohnzimmer
      climate: climate.wohnzimmer             # Ist, Ziel und deren Verlauf
      valve: sensor.wohnzimmer_ventil
      preset: input_select.voreinstellung_wohnzimmer   # 1–7/N; eine Änderung startet die Bewertung neu
health:                # Systemstatus: prüft automatisch alle Entitäten, die im Dashboard vorkommen
  room: system
  wide: true
  backup: sensor.backup_last_successful_automatic_backup       # optional
  next_backup: sensor.backup_next_scheduled_automatic_backup   # optional
  backup_hours: 72     # ab wann das Backup als zu alt gilt
  low: 20              # Batterie unter 20 % = schwach
  exclude: [switch.weihnachtsbaum]   # absichtlich oft aus: nie als Problem zählen
  names:               # eigene Namen, z. B. für Batterien
    sensor.jackery_soc: Jackery
```

Der Systemstatus lässt Handys, Laptops und in HA ausgeblendete Batterien weg; „unknown“ (z. B. ein nie gedrückter Knopf) zählt nicht als Fehler, nur „unavailable“.

Die Termine gibt es auch als eigene Karte (`type: custom:flatwhite-agenda-card` mit denselben Optionen). Für iCloud empfiehlt sich die CalDAV-Integration mit einem app-spezifischen Passwort (`https://caldav.icloud.com`): sie braucht keine Zwei-Faktor-Bestätigung.

### Übersicht kompakt, Einstellungen zum Antippen

```yaml
compact: true                       # kleinere Kacheln, Wetter mit 4 Tagen, Termine als kurze Liste
overview_when_active: [tv, boiler]  # diese Karten erscheinen in der Übersicht nur, solange sie laufen
controls:
  - room: home
    title: Schnellzugriff
    tiles: true        # Schalter und Knöpfe als Kacheln: die ganze Kachel schaltet
    order: -1          # Reihenfolge in der Übersicht (kleiner = weiter oben)
  - room: eingang
    title: Klingel & Bewegung
    fold: true         # zugeklappt mit Zusammenfassung („2 von 3 an“); Antippen öffnet die ganze Liste
    wide: true         # über die volle Breite
    items: [...]
```

## Bauen und prüfen

`bun install && bun run build` ergibt `dist/flatwhite-de.js`.

- `bun run check`: Typprüfung (TypeScript, `strict`)
- `bun run test`: über 400 Tests mit einem ausgedachten Zuhause, ohne echtes Home Assistant
- Jeder Push läuft durch dieselben Prüfungen auf GitHub; dazu wird geprüft, dass `dist/` zum Quellcode passt.

## Lizenz und Rechte

- **Code:** MIT-Lizenz (siehe `LICENSE`). Flatwhite DE baut auf [Flatwhite](https://github.com/flatwhiteflow/flatwhite-ha) von Fabio Petriccione auf (ebenfalls MIT); der Urheberhinweis steht in `LICENSE` und als Kommentar am Anfang von `dist/flatwhite-de.js`.
- **Keine fremden Bibliotheken im Bundle:** `dist/flatwhite-de.js` enthält nur den eigenen Code dieses Repos. Die Entwicklungswerkzeuge (TypeScript, happy-dom, Playwright, `@mdi/js` für den Test-Harness) werden nicht mit ausgeliefert.
- **Schriften:** nur die Systemschriften des Geräts – es wird nichts von fremden Servern (z. B. Google Fonts) nachgeladen.
- **Symbole:** kommen aus Home Assistant selbst (`ha-icon`, Material Design Icons, Apache 2.0); dieses Repo liefert keine Icon-Dateien aus.
- **Marken:** Namen wie Spotify, Tesla, Philips, Shelly oder Apple/iCloud bezeichnen nur die jeweils angebundenen Geräte und Dienste. Das Design ist eigenständig und lehnt sich an keine Film-, Comic- oder Markenwelt an.
- **Karten anderer Projekte** (z. B. aus HACS), die im eigenen Dashboard eingebettet werden, gehören nicht zu diesem Repo und stehen unter ihren eigenen Lizenzen.

### Raumseiten und Kategorien

- Jede Raumseite beginnt mit dem **Regler** des Raums: Ring zum Ziehen, ± und Betriebsart (bei Homematic IP „Wochenplan“ und „Manuell“) sowie Boost, wenn das Gerät ihn kann. Danach folgen Bedienung, Geräte und zuletzt die Einstellungen.
- `climate[].reading`: Name des eigenen Fühlers, z. B. `Boden` bei einer Fußbodenheizung. Ohne Angabe steht „Jetzt“, oder „Fühler“, wenn er vom Raumthermometer (`temperatures`) abweicht.
- `climate[].goal`: Wunsch-Raumtemperatur (`input_number`/`number`), z. B. für eine Fußbodenheizung, die bei Erreichen ausgeschaltet wird. Erscheint direkt unter dem Regler mit − / +. Dazu optional `goal_label` (Standard „Raumtemperatur“) und `goal_hint`.
- In der Übersicht zeigt **Raumklima** je Raum eine Kachel. Antippen öffnet den Raum. Mit `climate_tiles: full` gibt es die alten Regler-Kacheln.
- Unter der Begrüßung stehen **Kategorien**: Klima, Strom, Warmwasser, Termine und Draußen. Klima öffnet die Seite `heizung`, Strom die Seite `energie`, falls es diese Räume gibt. `telemetry: false` blendet sie aus.
- Ein Raum mit `overview: false` ist eine eigene Seite: Karten mit diesem `room` stehen nur dort und nicht in der Übersicht.
