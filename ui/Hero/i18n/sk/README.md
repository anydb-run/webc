# Adaptívny layout nadobrazovkovej sekcie domovskej stránky

Na širokých obrazovkách je vľavo zaradený nadpis, úvodný text a tlačidlá akcií, vpravo logo. Na úzkych obrazovkách sú logo a nadpis vedľa seba vycentrované, úvodný text a tlačidlá každý na samostatnom riadku. Pri prepnutí rozloženia sa zachovávajú pôvodné uzly a priebeh animácie.

## Príklad zapojenia

```html
<section class="Hero">
  <div class="HeroRow">
    <img class="HeroMark" src="/logo.svg" alt="">
    <div class="H1 Start">
      <h1>WebC</h1>
      <div class="Brief">Nová vývojová paradigma stvorená pre umeleckú inteligenciu</div>
      <div class="BtnActions">
        <a class="Btn LgBtn Multiline Main" href="/zh/ui">Všetky komponenty</a>
        <a class="Btn LgBtn Multiline" href="/zh/doc/dev">Dokumentácia</a>
      </div>
    </div>
  </div>
</section>
```

## Kľúčové body použitia

- Komponenty poskytujú len štýly, nie je potrebné volať funkciu na zapojenie. Logo môže byť obrázok alebo konteiner s canvasom. Interakciu a čistenie zabezpečuje strana, ktorá komponenty používa.
- Úvodnú aj akčnú oblasť je možné vynechať. Na úzkych obrazovkách majú dve tlačidlá rovnakú šírku, jediné tlačidlo vyplní celú akčnú oblasť. Dlhý text sa môže lámať na viac riadkov.
- V koreňovom uzle nastavte `--hero-title` a `--hero-title-sm` na úpravu veľkosti písania nadpisu pre široké a úzke obrazovky. Hlavné tlačidlo pokračuje v používaní `--bg-main`.

## Použitie firemného loga

Pridejte koreňovému uzlu `Branded`, pomocou `<h1><span>názov značky</span></h1>` zachovajte text titulu a nastavte `--hero-aspect` na pomer strán logotypu. Zdrojový kód SVG logotypu sa importuje cez JS `?raw` a odovzdá do [Word3d](../../../Word3d/i18n/zh/README.md), `--hero-word` sa už nepoužíva. Pri úzkej obrazovke sa od celkovej šírky odčíta medzera a výsledok sa vydelí (pomerom strán logotypu + 1), čím vznikne spoločná výška ikony a logotypu. Ak má ikona na všetkých štyroch stranách rovnaký priehľadný okraj, pomocou `--hero-inset` zadajte podiel okraja na jednej strane. Pri širokej obrazovke sa ikona zoraďuje podľa výšky obsahu vľavo a pri nedostatku miesta sa obmedzí jej veľkosť. Tlač a vynútený farebný režim zobrazia pôvodný titul.

`--hero-wide` a `--hero-narrow` určujú príslušne maximálnu šírku textovej oblasti v čínčtine pri širokých obrazovkách a maximálnu šírku celého obsahu pri úzkych obrazovkách. Zhrnutie riadi farbu textu a farbu spodného okraja pomocou `--hero-ink` a `--hero-edge`. Šablóna v koreňovom uzle podľa dĺžky aktuálneho prekladu poskytuje `--hero-chars` ako počiatočnú hodnotu pre prvú obrazovku; pri povolení `heroView` sa súčasne pripojí čisto skriptový komponent [textFit](../../../textFit/i18n/zh/README.md), ktorý meraním cez offscreen canvas a dynamickým programovaním automaticky vypočíta `--hero-size` s najvhodnejšou šírkou pre každý jazyk. Čínske plnošírové znaky majú minimálne 16 px, na úzkych obrazovkách najviac 22 px, na širokých najviac 26 px; kratšie frázy sa zarovnávajú medzerami medzi znakmi.

Keď sa má pohybovať s ikonou, použite štruktúru titulu z [3D logotypu](../../../Word3d/i18n/zh/README.md). Statickú záložnú grafiku odovzdáva [Stage3d](../../../Stage3d/i18n/zh/README.md) cez JS a pripája sa podľa potreby. [3D úvod](../../../Text3d/i18n/zh/README.md) kreslí línie v poradí čítania a synchronne s logotypom ich vyfarbuje. Po vypnutí dynamických efektov sa zobrazí pôvodný preklad.
