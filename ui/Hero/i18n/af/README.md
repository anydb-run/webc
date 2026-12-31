# Aanpasbare tuisblad-eerste-skermlêouting

Op 'n breë skerm word die titel, inleiding en bedieningsknoppies aan die linkerkant geplaas, met die logo aan die regterkant. Op 'n smalle skerm word die logo en titel naas mekaar gesentreer, met die inleiding en knoppies elk op 'n eie lyn. Wanneer die lêouting gewissel word, word die oorspronklike knope en animasievoortgang behou.

## Integrasie-voorbeeld

```html
<section class="Hero">
  <div class="HeroRow">
    <img class="HeroMark" src="/logo.svg" alt="">
    <div class="H1 Start">
      <h1>WebC</h1>
      <div class="Brief">'n Nuwe ontwikkelingsparadigma, ontwerp vir kunsmatige intelligensie</div>
      <div class="BtnActions">
        <a class="Btn LgBtn Multiline Main" href="/zh/ui">Alle komponente</a>
        <a class="Btn LgBtn Multiline" href="/zh/doc/dev">Dokumentasie</a>
      </div>
    </div>
  </div>
</section>
```

## Belangrike gebruikspunte

- Komponente verskaf slegs stiele; daar hoef geen monteringsfunksie aangeroep te word nie. Die logo kan 'n prent wees of 'n houer met 'n canvas. Interaksie en opruiming is die verantwoordelikheid van die gebruiker.
- Beide die inleiding en die bedieningsarea kan weggelaat word. Op 'n smalle skerm is twee knoppies ewe breed, en 'n enkele knoppie vul die bedieningsarea op. Langer teks kan omwikkel word.
- Stel `--hero-title` en `--hero-title-sm` op die wortelknoop in om die titellettergrootte vir breë en smalle skerms aan te pas. Die hoofknoppie gebruik steeds `--bg-main`.

## Gebruik die handelsmerk-woordmerke

Voeg `Branded` by aan die wortelknou, gebruik `<h1><span>merkenaam</span></h1>` om die kopteks te behou, en stel `--hero-aspect` op die breutelte-verhouding van die merkwoord. Die merkwoord-SVG-bronkode word per JS `?raw` geïmporteer en na [Word3d](../../../Word3d/i18n/zh/README.md) oorgedra; `--hero-word` word nie meer gebruik nie. Op nou skerms word die spasing van die totale breedte afgeneem, gedeel deur die breutelte-verhouding van die merkwoord plus een, om die gemeenskaplike hoogte van die ikoon en die merkwoord te bereik. As die ikoon gelyke onsigbare rande aan alle vier kante het, gebruik `--hero-inset` om die een-kant-randverhouding aan te dui. Op wye skerms word die ikoon volgens die hoogte van die linkerkant-inhoud gerangskik; die grootte word beperk wanneer daar onvoldoende ruimte is. Drukmodus en geforseerde kleurmodus vertoon die oorspronklike titel.

`--hero-wide` en `--hero-narrow` beheel onderskeidelik die maksimum breedte van die wy-skermskerm-Chinese-tekstgebied en die volledige inhoudsgroep op nu-skermskerm. Die opsomming gebruik `--hero-ink` en `--hero-edge` om die tekskleur en die onderste-randkleur te beheer. Die sjabloon verskaf `--hero-chars` op die wortelknoop as die eerste-skermskerm-beginwaarde volgens die huidige vertalinglengte; wanneer `heroView` geaktiveer word, word die suiwer-skripsiekomponent [textFit](../../../textFit/i18n/zh/README.md) gelyktydig gemonteer, en deur af-skerm-kanvas-meting en dinamiese beplanning word outomaties die per-taal `--hero-size` bereken wat die beste by die breedte pas. Chinese volbreedte-tekens: minimum 16 piksels, nu-skermskerm: maksimum 22 piksels, wy-skermskerm: maksimum 26 piksels, kort frases word deur letter-tussenruimte gelyk.

Wanneer die titel saam met die ikoon moet beweeg, gebruik die titelstruktuur van die [driemetingse merkwoord](../../../Word3d/i18n/zh/README.md). Die statiese terugvalprent word deur [Stage3d](../../../Stage3d/i18n/zh/README.md) per JS oorgedra en volgens behoefte gemonteer. Die [driemetingse oorsig](../../../Text3d/i18n/zh/README.md) trek lyne in leesvolgorde en vul kleur gesinkroniseer met die merkwoord. Wanneer dinamiese effekte gesluit word, word die oorspronklike teks vertoon.
