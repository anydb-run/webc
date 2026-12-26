# Adaptív első képernyős elrendezés a főoldalon

Széles képernyőn a bal oldalon elhelyezkedik a cím, az ismertető és a műveleti gombok, a jobb oldalon pedig a logó. Szűk képernyőn a logó és a cím egymás mellett, középre igazítva jelenik meg, az ismertető és a gombok külön-külön egy sort foglalnak el. Az elrendezés váltásakor a meglévő csomópontok és az animáció haladása megmarad.

## Integrációs példa

```html
<section class="Hero">
  <div class="HeroRow">
    <img class="HeroMark" src="/logo.svg" alt="">
    <div class="H1 Start">
      <h1>WebC</h1>
      <div class="Brief">Új fejlesztési paradigma a mesterséges intelligencia számára</div>
      <div class="BtnActions">
        <a class="Btn LgBtn Multiline Main" href="/zh/ui">Összes komponens</a>
        <a class="Btn LgBtn Multiline" href="/zh/doc/dev">Dokumentáció</a>
      </div>
    </div>
  </div>
</section>
```

## Főbb használási szempontok

- A komponens csak stílust biztosít, nincs szükség fűzési függvény hívására. A logó képként vagy vásznat tartalmazó konténerként is megvalósítható. Az interakció és a takarítás a felhasználó feladata.
- Az ismertető és a műveleti terület is elhagyható. Szűk képernyőn a két gomb azonos szélességű, egyetlen gomb a teljes műveleti területet kitölti. A hosszú szövegek tördelődhetnek.
- A gyökércsomópontra beállítva a `--hero-title` és `--hero-title-sm` CSS-változókkal a széles és szűk képernyős cím betűmérete módosítható. A fő gomb a `--bg-main` CSS-változót követi.

## Márka logótipus használata

A gyökércsomóhoz adja hozzá a `Branded`-et. Az `<h1><span>Brandnév</span></h1>` elemmel tartsa meg a cím szövegét, és a `--hero-aspect` értékét állítsa a szöveges logó képarányára. A szöveges logó SVG forráskódját JS `?raw` importon keresztül kell átadni a [Word3d](../../../Word3d/i18n/zh/README.md) modulnak; a `--hero-word` már nem használatos. Szűk képernyőn a teljes szélességből vonja le a távolságot, majd ossza el a szöveges logó képaránya plusz egyvel – így kapja meg az ikon és a szöveges logó közös magasságát. Ha az ikon mind a négy oldalán egyenlő áttetsző margó van, a `--hero-inset`-tel adjon meg egyoldali margóarányt. Széles képernyőn az ikon a bal oldali tartalom magassága szerint rendeződik, és ha nem elegendő a hely, a mérete korlátozott. Nyomtatási módban és kényszerített színszabályozási módban az eredeti cím jelenik meg.

A `--hero-wide` és a `--hero-narrow` szabályozza a kínai nyelvű széles képernyős szövegi terület illetve a szűk képernyős teljes tartalmi csoport maximális szélességét. Az ismertető a `--hero-ink` és a `--hero-edge` változóval szabályozza a szöveg betűszínét és az alsó szélvonal színét. A sablon a gyökérnódon a jelenlegi fordítás hosszának megfelelően adja meg a `--hero-chars` értékét az elsődleges nézet kezdeti paramétereként; ha a `heroView` aktív, egyben beilleszti a tisztán szkriptes [textFit](../../../textFit/i18n/zh/README.md) komponenst, amely egy nem képernyős vászonon végzett mérések és dinamikus programozás alapján automatikusan kiszámítja minden nyelvhez a képernyőszélességnek legjobban megfelelő `--hero-size` értéket. A kínai teljes szélességű karaktereknél a minimális méret 16 pixel, szűk képernyőn a maximum 22 pixel, széles képernyőn 26 pixel; a rövid mondatokat karakterközi hézagok alkalmazásával igazítják.

Ha az ikon mozgásához kell igazodnia, a [3D szöveges logó](../../../Word3d/i18n/zh/README.md) címstrukturáját használja. A statikus tartalék képet a [Stage3d](../../../Stage3d/i18n/zh/README.md) adja át JS-en keresztül, és igény szerint csatolja. A [3D szöveg](../../../Text3d/i18n/zh/README.md) olvasási sorrendben rajzolja meg a vonalakat, és szinkronban színezi a szöveges logóval. A dinamikus effektek kikapcsolása esetén az eredeti fordítás jelenik meg.
