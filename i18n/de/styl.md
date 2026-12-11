# Design- und Nahtlosigkeitsstandards

Basierend auf [Lg](../../ui/Lg/) für Design-Tokens, [Bg](../../ui/Bg/) für die nahtlose Leinwand und [Btn](../../ui/Btn/) für das Button-System: Stile schlicht und wiederverwendbar halten, Gradienten und Abmessungen nicht mehrfach manuell schreiben.

## 1. Wiederverwendung grundlegender Stilkomponenten und Variablen-Tokens

- Für mehrfach wiederverwendete Farb-, Verlaufs- und Layoutparameter sollten vorrangig die im `:root` mit `Lg` knapp definierten Kernvariablen verwendet werden (mit abgesicherten Standardwerten, um auch die eigenständige Vorschau einzelner Komponenten zu ermöglichen); lokale visuelle Werte, die nur in einer einzelnen Komponente verwendet werden, werden direkt in der `_.styl` der Komponente festgelegt:
  - Farbschichten: `var(--c-ink, #111)`, `var(--c-txt, #333)`, `var(--c-sub, #666)`, `var(--c-meta, #86868b)`, `var(--c-line, #00000014)`
  - Akzente und Feedback: `var(--c-main, #0071e3)`, `var(--c-ok, #0a7c50)`, `var(--c-err, #dc2626)`
  - Oberflächen und Überschriften: `var(--bg-glass)`, `var(--bg-main)`, `var(--bg-head)`, `var(--sh-head)`
  - Layout-Rhythmus: `var(--w-max)`, `var(--pad-x)`, `var(--inset-x)`, `var(--sp-sec)`
- Button-Stile werden einheitlich in JS über `import '../Btn/_.js'` importiert, wobei die Klassennamen wiederverwendet werden. Das Überschreiben von Button-Abmessungen und -Hintergründen in Business-Komponenten oder `demo/_.styl` ist untersagt:
  - `.Btn` / `.Btn.Main` / `.Btn.Err`: Standard-, Hauptfarben- und Warn-Buttons
  - `.BtnC`: `44x44px` runde schwebende Werkzeug-Buttons (gemeinsam verwendet von `Back`, `I18nBtn`, `SearchBtn`)
  - `.BtnIco`: `32x32px` Inline-Symbol-Buttons (automatisch `flex-shrink: 0` gegen Quetschen und Zeilenumbruch)
- Hintergrund für Seiten- oder Einzelkomponenten-Debugging wird einheitlich über JS `import '../Bg/_.js'` als nahtlose Seiden-Weichlicht-Leinwand wiederverwendet; Gradientenhintergründe dürfen nicht per Copy-and-Paste eingefügt werden.

## 2. Gültigkeitsbereich und Vermeidung von Klassennamenkonflikten

- Alle Stile werden unterhalb der eigenen Wurzelklassennamen der Komponente geschrieben (z. B. `.Card`, `.Tab`, `.Box`).
- Klassennamen von Unterelementen innerhalb einer Komponente dürfen keinesfalls mit den Wurzelklassennamen anderer Komponenten identisch sein, um Stilüberschneidungen bei kombinierter Einbindung zu verhindern:
  - Die Inhaltshülle des `Box`-Popups verwendet `.BoxCard` und darf nicht mit `.Card` der `Card`-Komponente identisch sein
  - Die Registerkartenleiste von `Tab` verwendet `.TabNav` und darf nicht mit `.Nav` der `Nav`-Komponente identisch sein (um die Vererbung von `pointer-events: none` zu vermeiden)
  - Die Darstellungs-Einträge von `Scroll` verwenden `.Item` und dürfen nicht mit `.Card` identisch sein
- Cross-Component-`@import` in `_.styl` oder `demo/_.styl` ist untersagt; abhängige Stile werden einheitlich automatisch über JS `import '../Other/_.js'` eingebunden.

## 3. Details zum nahtlosen Flüssigglas-Design

- Verzicht auf verschachtelte große weiße Kästen: Inhalte werden direkt auf der fluiden `Bg`-Leinwand gesetzt, um massive weiße Panels und durchgehende weiße Kopfzeilen zu vermeiden.
- Für Dropdown-Menüs wird die maßgeschneiderte Milchglas-Overlay-Ebene `.SelMenu` von [Select](../../ui/Select/) verwendet, um zu vermeiden, dass das native schwarze `<select>`-Menü des Browsers direkt eingeblendet und die visuelle Qualität beeinträchtigt wird.
- Mobile Endgeräte und Ausrichtungsdetails:
  - Der Listencontainer `.CardLi` im Such-Popup und das obere Eingabefeld `.SearchHead` müssen links und rechts pixelgenau ausgerichtet sein
  - Das Such-Popup wird auf mobilen Endgeräten nach oben ausgerichtet, um die Soft-Tastatur zu umgehen; die Schriftgröße des Eingabefelds darf nicht kleiner als `16px` sein, um eine automatische Vergrößerung durch iOS zu verhindern
  - Bei schmalen Bildschirmen wird das Raster automatisch auf eine Spalte reduziert, um sicherzustellen, dass `scrollWidth <= innerWidth` gilt

## 4. Anforderungen an das Verfassen mit Stylus, Schriftarten und Ressourcen

- In den `.styl` von normalen Komponenten und `demo/` ist das Festlegen von `font-family` untersagt; die websiteweit verwendete variable Online-Schriftart wird einheitlich über das `css:`-Feld von [site.nt](../../site/site.nt) eingebunden (standardmäßig werden die serifenlose Schrift `t` und die Monospace-Schrift `c` aus dem `18s`-Schriftartenpaket geladen), [Bg](../../ui/Bg/) legt über `@layer base` einheitlich die globale Schriftart, die Schriftartvererbung für Formularsteuerelemente sowie die Monospace-Hilfsklasse `.Mono` fest (für die Monospace-Darstellung oder -Eingabe wird einheitlich die Klasse `Mono` hinzugefügt oder `<code>`/`<pre>` verwendet).
- Es sind standardmäßige CSS-Eigenschaften zu verwenden; `-webkit-`-Präfixe dürfen nicht manuell geschrieben werden. Pixelabmessungen sollten möglichst als ganze Zahlen in `px` angegeben werden.
- Stylus darf nur grundlegende Einrückungen und Variablen verwenden; benutzerdefinierte Funktionen oder komplexe Mixins sind untersagt.
- Icons der Komponenten werden in `ui/<Comp>/svg/` abgelegt und in `_.styl` über den relativen Pfad `./svg/xxx.svg` referenziert; `webc dl` und `webc pub` scannen, inline einbinden oder extrahieren und deduplizieren diese automatisch.
