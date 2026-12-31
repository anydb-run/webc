# Responsives Layout für den ersten Bildschirm der Startseite

Im Breitenmodus werden Titel, Beschreibung und Aktionsbuttons links sowie das Logo rechts angeordnet. Im Schmalmodus stehen Logo und Titel nebeneinander zentriert; Beschreibung und Buttons nehmen jeweils eine eigene Zeile ein. Beim Umschalten des Layouts werden vorhandene Knoten und der Fortschritt laufender Animationen beibehalten.

## Integrationsbeispiel

```html
<section class="Hero">
  <div class="HeroRow">
    <img class="HeroMark" src="/logo.svg" alt="">
    <div class="H1 Start">
      <h1>WebC</h1>
      <div class="Brief">Ein neues Entwicklungsparadigma für künstliche Intelligenz</div>
      <div class="BtnActions">
        <a class="Btn LgBtn Multiline Main" href="/zh/ui">Alle Komponenten</a>
        <a class="Btn LgBtn Multiline" href="/zh/doc/dev">Dokumentation</a>
      </div>
    </div>
  </div>
</section>
```

## Nutzungshinweise

- Die Komponente liefert ausschließlich Stile; eine Mount-Funktion muss nicht aufgerufen werden. Das Logo kann ein Bild oder ein Container mit Canvas sein. Interaktion und Aufräumen liegen in der Verantwortung des Anbieters.
- Beschreibung und Aktionsbereich sind jeweils optional. Im Schmalmodus haben zwei Buttons die gleiche Breite; ein einzelner Button füllt den gesamten Aktionsbereich. Lange Texte werden umbrochen.
- An den Wurzelknoten werden `--hero-title` und `--hero-title-sm` gesetzt, um die Titelschriftgröße im Breiten- bzw. Schmalmodus anzupassen. Der Hauptbutton verwendet `--bg-main`.

## Wortmarke verwenden

Dem Wurzelknoten `Branded` hinzufügen, den Titeltext mit `<h1><span>Markenname</span></h1>` bewahren und `--hero-aspect` auf das Seitenverhältnis der Wortmark einstellen. Die SVG-Quelle der Wortmark wird per JS-`?raw`-Import an [Word3d](../../../Word3d/i18n/zh/README.md) übergeben; `--hero-word` entfällt. Auf schmalen Anzeigen wird die Gesamtbreite um die Abstände gekürzt und durch das Seitenverhältnis der Wortmark plus eins geteilt, um die gemeinsame Höhe von Icon und Wortmark zu ermitteln. Gibt es gleichmäßigen transparenten Weißraum auf allen vier Seiten des Icons, den Anteil des Einzelseitenrands über `--hero-inset` angeben. Auf breiten Anzeigen wird das Icon nach der Inhaltshöhe links ausgerichtet und bei Platzmangel die Größe begrenzt. Im Druck und im erzwungenen Farbmodus wird der ursprüngliche Titel angezeigt.

`--hero-wide` und `--hero-narrow` steuern jeweils die maximale Breite des Textbereichs für Chinesisch auf breiten Bildschirmen bzw. der gesamten Inhaltsgruppe auf schmalen Bildschirmen. Die Einleitung nutzt `--hero-ink` und `--hero-edge`, um die Farbe der Schriftfläche und der Unterkante zu steuern. Das Template stellt am Wurzelknoten entsprechend der aktuellen Länge der Übersetzung `--hero-chars` als Ausgangswert für den ersten Bildschirm bereit; beim Aktivieren von `heroView` wird zugleich die reine Skriptkomponente [textFit](../../../textFit/i18n/zh/README.md) eingebunden, die per Offscreen-Canvas-Messung und dynamischer Programmierung automatisch die für die jeweilige Sprache am besten zur Breite passende `--hero-size` berechnet. Chinesische Vollbreitzeichen haben mindestens 16 Pixel, auf schmalen Bildschirmen höchstens 22 Pixel, auf breiten Bildschirmen höchstens 26 Pixel; kurze Sätze werden durch Zwischenraum zwischen den Zeichen ausgerichtet.

Soll das Element mit dem Icon bewegt werden, die Titelstruktur der [3D-Wortmark](../../../Word3d/i18n/zh/README.md) verwenden. Statische Fallback-Bilder liefert [Stage3d](../../../Stage3d/i18n/zh/README.md) per JS und werden bei Bedarf eingebunden. [3D-Text](../../../Text3d/i18n/zh/README.md) führt in Leseabfolge die Konturen und färbt die Wortmark synchron ein. Bei deaktivierten dynamischen Effekten wird der ursprüngliche Text angezeigt.
