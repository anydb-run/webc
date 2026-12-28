# Prilagodljiv raspored prvog ekrana početne stranice

Na širokim zaslonima naslov, opis i gumbi za akcije raspoređeni su s lijeve strane, dok se logo nalazi desno. Na užim zaslonima logo i naslov poravnani su vodoravno u sredini, a opis i gumbi svaki zauzimaju vlastiti redak. Pri promjeni rasporeda zadržavaju se postojeći čvorovi i napredak animacija.

## Primjer integracije

```html
<section class="Hero">
  <div class="HeroRow">
    <img class="HeroMark" src="/logo.svg" alt="">
    <div class="H1 Start">
      <h1>WebC</h1>
      <div class="Brief">Nova razvojna paradigma stvorena za umjetnu inteligenciju</div>
      <div class="BtnActions">
        <a class="Btn LgBtn Multiline Main" href="/zh/ui">Sve komponente</a>
        <a class="Btn LgBtn Multiline" href="/zh/doc/dev">Dokumentacija</a>
      </div>
    </div>
  </div>
</section>
```

## Ključne napomene za korištenje

- Komponenta osigurava samo stilove; nije potrebno pozivati funkciju za montažu. Logo može biti slika ili kontejner s platnom. Interakcije i čišćenje su odgovornost korisnika.
- Opis i područje za akcije mogu se izostaviti. Na užim zaslonima dva gumba imaju istu širinu, a pojedinačni gumb popunjava cijelo područje za akcije. Duži tekstovi mogu se prelomiti u novi redak.
- Postavite `--hero-title` i `--hero-title-sm` na korijenskom čvoru za prilagodbu veličine naslova na širokim i užim zaslonima. Glavni gumb zadržava `--bg-main`.

## Korištenje brendiranog znakopisa

Dodajte `Branded` na korjenski čvor. Kroz `<h1><span>naziv marke</span></h1>` zadržite tekst naslova i postavite `--hero-aspect` na omjer stranica logotipa. Izvorni SVG kôd logotipa uvozi se putem JS `?raw` i proslijeđuje se u [Word3d](../../../Word3d/i18n/zh/README.md); varijabla `--hero-word` se više ne koristi. Na uskim ekranima od ukupne širine odbija se razmak, rezultat se dijeli s (omjer stranica logotipa + 1) i dobiva se zajednička visina ikone i logotipa. Ako ikona ima jednaku prozirnu maržu sa svih strana, koristite `--hero-inset` za udio marže po jednoj strani. Na širokim ekranima ikone se poredaju prema visini sadržaja s lijeve strane, a veličina se ograničava kad nedostaje prostora. U načinu za tisak i prisiljenom načinu boje prikazuje se izvorni naslov.

`--hero-wide` i `--hero-narrow` redom određuju maksimalnu širinu tekstualnog područja na širokom zaslonju te sadržaja cijele grupe na uskom zaslonju. U sažetku boju pisma i donjeg ruba kontroliraju `--hero-ink` i `--hero-edge`. Predložak na korijenskom čvoru prema dužini trenutnog prijevoda osigurava `--hero-chars` kao početnu vrijednost za početni zaslon; pri uključivanju `heroView` istovremeno se ugrađuje čista skriptna komponenta [textFit](../../../textFit/i18n/zh/README.md) koja mjerenjem na izvanzaslonskom platnu i dinamičkim programiranjem automatski izračunava `--hero-size` najprirodnije prilagođen širini za svaki jezik. Kineski puni znakovi imaju minimum 16 piksela, na uskom zaslonju maksimum 22 piksela, na širokom zaslonju 26 piksela; kraće rečenice poravnavaju se razmacima između znakova.

Kada treba pratiti gibanje ikone, koristite strukturu naslova iz [3D logotip](../../../Word3d/i18n/zh/README.md). Statičnu rezervnu sliku modul [Stage3d](../../../Stage3d/i18n/zh/README.md) provodi putem JS-a te se po potrebi ugrađuje. [3D opis](../../../Text3d/i18n/zh/README.md) se crtaju redom čitanja, uz sinkronizaciju bojanja s logotipom. Kada su dinamički efekti isključeni, prikazuje se izvorni prijevod.
