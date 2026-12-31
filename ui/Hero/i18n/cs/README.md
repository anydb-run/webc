# Adaptivní rozvržení první obrazovky úvodní stránky

Na širokých displejích se vlevo řadí nadpis, popis a tlačítka akcí, vpravo je umístěno logo. Na úzkých displejích jsou logo a nadpis uprostřed vedle sebe, popis a tlačítka každý v samostatném řádku. Při přepínání rozvržení se zachovávají stávající uzly a pokrok animací.

## Příklad integrace

```html
<section class="Hero">
  <div class="HeroRow">
    <img class="HeroMark" src="/logo.svg" alt="">
    <div class="H1 Start">
      <h1>WebC</h1>
      <div class="Brief">Nové vývojové paradigma pro umělou inteligenci</div>
      <div class="BtnActions">
        <a class="Btn LgBtn Multiline Main" href="/zh/ui">Všechny komponenty</a>
        <a class="Btn LgBtn Multiline" href="/zh/doc/dev">Dokumentace</a>
      </div>
    </div>
  </div>
</section>
```

## Důležité body při použití

- Komponenta poskytuje pouze styly, není třeba volat funkci pro připojení. Logo může být obrázek, ale i kontejner s plátnem (canvas). Interakce a úklid jsou odpovědností uživatele komponenty.
- Popis i akční oblast lze vynechat. Na úzkých displejích mají dvě tlačítka stejnou šířku, jedno tlačítko vyplní celou akční oblast. Dlouhý text se může zalomit.
- V kořenovém uzlu nastavte `--hero-title` a `--hero-title-sm` pro úpravu velikosti písma nadpisu na širokých a úzkých displejích. Hlavní tlačítko používá `--bg-main`.

## Použití značkového wordmarku

Přidejte k kořenovému uzlu `Branded`, pomocí `<h1><span>název značky</span></h1>` zachovejte text titulu a nastavte `--hero-aspect` na poměr stran logotypu. Zdrojový kód SVG logotypu se do [Word3d](../../../Word3d/i18n/zh/README.md) načte přes JS `?raw`; proměnná `--hero-word` se již nepoužívá. Na úzkých obrazovkách se od celkové šířky odečtou mezery a výsledek se vydělí hodnotou (poměr stran logotypu + 1), čímž se získá společná výška ikony a logotypu. Pokud má ikona stejné průhledné pole na všech čtyřech stranách, poměr jednostranného pole na stranu určete pomocí `--hero-inset`. Na širokých obrazovkách se ikona srovná s výškou obsahu vlevo; při nedostatečném prostoru se její velikost omezí. V tiskovém režimu i při nuceném zobrazení barev se zobrazí původní titul.

`--hero-wide` a `--hero-narrow` určují maximální šířku textové oblasti na široké obrazovce v čínštině a maximální šířku obsahu celé skupiny na úzké obrazovce. V úvodním textu barvu znaků a dolního okraje ovládají `--hero-ink` a `--hero-edge`. Šablona v kořenovém uzlu poskytuje `--hero-chars` jako počáteční hodnotu pro první obrazovku podle délky aktuálního překladu; při zapnutí `heroView` se zároveň připojí čistý skriptový komponent [textFit](../../../textFit/i18n/zh/README.md), který pomocí měření na offscreen plátně a dynamického programování automaticky vypočítá `--hero-size` nejlépe přizpůsobený šířce pro každý jazyk. Čínské plnosložkové znaky mají minimální velikost 16 px, na úzké obrazovce maximálně 22 px a na široké maximálně 26 px; krátké fráze se zarovnávají meziznakovým odsazením.

Pokud se má s ikonou pohybovat, použijte strukturu titulu z [3D logotyp](../../../Word3d/i18n/zh/README.md). Statickou záložní grafiku do [Stage3d](../../../Stage3d/i18n/zh/README.md) předává JS a připojí se jen při potřebě. [3D popis](../../../Text3d/i18n/zh/README.md) vykresluje dráhy ve čtenářském pořadí a barvení se synchronizuje s logotypem. Po vypnutí dynamických efektů se zobrazí původní překlad.
