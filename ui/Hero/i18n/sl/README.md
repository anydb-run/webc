# Odzivna postavitev prvega zaslona domače strani

Na širokih zaslonih so naslov, opis in gumbi za ukrepe razporejeni levo, logotip pa desno. Na ozkih zaslonih sta logotip in naslov poravnana v sredino drug ob drugem, opis in gumbi pa vsak zasedajo eno vrstico. Ob preklopu postavitve se ohranijo prvotni vozli in napredek animacij.

## Primer integracije

```html
<section class="Hero">
  <div class="HeroRow">
    <img class="HeroMark" src="/logo.svg" alt="">
    <div class="H1 Start">
      <h1>WebC</h1>
      <div class="Brief">Nova razvojna paradigma, ustvarjena za umetno inteligeno</div>
      <div class="BtnActions">
        <a class="Btn LgBtn Multiline Main" href="/zh/ui">Vse komponente</a>
        <a class="Btn LgBtn Multiline" href="/zh/doc/dev">Dokumentacija</a>
      </div>
    </div>
  </div>
</section>
```

## Ključna navodila za uporabo

- Komponente ponujajo le sloge, klic montažne funkcije ni potreben. Logotip je lahko slika ali vsebnik s platnom. Za interakcijo in čiščenje je odgovoren uporabnik.
- Opis in ukrepsko področje sta lahko izpuščena. Na ozkem zaslonu imata dva gumba enako širino, en sam gumb pa zasede celotno ukrepsko področje. Dolgo besedilo se lahko prelomi.
- Na korenskem vozlu nastavite `--hero-title` in `--hero-title-sm` za prilagoditev velikosti pisave naslova na širokem in ozkem zaslonu. Glavni gumb nadalje uporablja `--bg-main`.

## Uporaba besednega logotipa znamke

Korenskemu vozlišču dodajte `Branded`, z `<h1><span>ime blagovne znamke</span></h1>` ohranite besedilo naslova in nastavite `--hero-aspect` na razmerje širine in višine logotipa. Vir SVG logotipa se prek JS uvoza `?raw` preda v [Word3d](../../../Word3d/i18n/zh/README.md); `--hero-word` se ne uporablja več. Na ozkem zaslonu od skupne širine odštejemo razmik, rezultat delimo z razmerjem širine in višine logotipa plus en in tako dobimo skupno višino ikone in logotipa. Če ima ikona enako prosojno praznino na vseh štirih straneh, s `--hero-inset` navedite delež praznine za eno stran. Na širokem zaslonu se ikone poravnajo glede na višino vsebine na levi strani; pri pomanjkanju prostora je velikost omejena. Pri tisku in v prisiljenem barvnem načinu se prikaže izvorni naslov.

`--hero-wide` in `--hero-narrow` posamezno določata maksimalno širino: `--hero-wide` za besedilno območje na širokem zaslonu, `--hero-narrow` pa za vsebino celotne skupine na ožjem zaslonu. Uvod uporablja `--hero-ink` in `--hero-edge` za barvo besedila oziroma spodnjega roba. Predložek na korenitem vozlu zagotovi `--hero-chars` kot začetno vrednost prvega zaslona glede na dolžino trenutnega prevoda; ko je vklopljen `heroView`, se hkrati namesti čista skriptna komponenta [textFit](../../../textFit/i18n/zh/README.md), ki z merjenjem na izvenzaslonskem platnu in dinamičnim programiranjem samodejno izračuna `--hero-size`, ki najbolje ustreza širini posameznega jezika. Znakom kitajskega pisma polne širine je minimalna velikost 16 pik, na ožjem zaslonu največ 22 pik, na širokem zaslonu pa največ 26 pik; kratke fraze se poravnajo s pomočjo razmikov med znaki.

Kadar mora naslov slediti premikanju ikone, uporabite strukturo naslova iz [3D logotipa](../../../Word3d/i18n/zh/README.md). Statično nadomestno sliko [Stage3d](../../../Stage3d/i18n/zh/README.md) posreduje prek JS in jo po potrebi pripne. [3D besedilo](../../../Text3d/i18n/zh/README.md) v bralnem vrstnem redu izriše črte in hkrati z logotipom nanese barvo. Ko so dinamični učinki izklopljeni, se prikaže izvorni prevod.
