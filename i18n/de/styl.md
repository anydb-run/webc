# Design- und Nahtlosigkeitsstandards

Basierend auf [Lg](../../ui/Lg/) für Design-Tokens, [Bg](../../ui/Bg/) für die nahtlose Leinwand und [Btn](../../ui/Btn/) für das Button-System: Stile schlicht und wiederverwendbar halten, Gradienten und Abmessungen nicht mehrfach manuell schreiben.

## 1. Wiederverwendung grundlegender Stilkomponenten und Variablen-Tokens

- Für Farben, Verläufe, abgerundete Ecken und Schatten werden vorzugsweise die in `:root` definierten CSS-Variablen von `Lg` verwendet (mit Fallback-Standardwerten für die eigenständige Vorschau einzelner Komponenten):
  - Text und feine Linien: `var(--c-ink, #111)`, `var(--c-title, #222)`, `var(--c-txt, #333)`, `var(--c-sub, #666)`, `var(--c-muted, #777)`, `var(--c-line, #00000014)`
  - Akzente und Feedback: `var(--c-main, #0071e3)`, `var(--c-ok, #0a7c50)`, `var(--c-err, #dc2626)`
  - Glas-Oberflächen: `var(--bg-glass)`, `var(--bg-card)`, `var(--bg-pop)`, `var(--bg-code)`, `var(--sh-in)`, `var(--sh-card)`, `var(--sh-pop)`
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
- Dropdown-Menüs verwenden die maßgeschneiderte Mattglas-Schwebeschicht `.Menu` von [Select](../../ui/Select/), um das direkte Einblenden des nativen schwarzen `<select>`-Menüs des Browsers und die dadurch beeinträchtigte Optik zu vermeiden.
- Mobile Endgeräte und Ausrichtungsdetails:
  - Der Listencontainer `.CardLi` im Such-Popup und das obere Eingabefeld `.SearchHead` müssen links und rechts pixelgenau ausgerichtet sein
  - Das Such-Popup wird auf mobilen Endgeräten nach oben ausgerichtet, um die Soft-Tastatur zu umgehen; die Schriftgröße des Eingabefelds darf nicht kleiner als `16px` sein, um eine automatische Vergrößerung durch iOS zu verhindern
  - Bei schmalen Bildschirmen wird das Raster automatisch auf eine Spalte reduziert, um sicherzustellen, dass `scrollWidth <= innerWidth` gilt

## 4. Anforderungen an Stylus- und Ressourcensyntax

- Es sind standardmäßige CSS-Eigenschaften zu verwenden; `-webkit-`-Präfixe dürfen nicht manuell geschrieben werden. Pixelabmessungen sollten möglichst als ganze Zahlen in `px` angegeben werden.
- Stylus darf nur grundlegende Einrückungen und Variablen verwenden; benutzerdefinierte Funktionen oder komplexe Mixins sind untersagt.
- Icons der Komponenten werden in `ui/<Comp>/svg/` abgelegt und in `_.styl` über den relativen Pfad `./svg/xxx.svg` referenziert; `webc dl` und `webc pub` scannen, inline einbinden oder extrahieren und deduplizieren diese automatisch.
- Die für Lynx bestimmte Kernstruktur und Aktivierungszustände dürfen nicht von Web-spezifischen Selektoren wie `:has()`, `::backdrop` oder `::-webkit-scrollbar` abhängen.
