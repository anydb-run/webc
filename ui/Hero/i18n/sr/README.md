# Adaptivni raspored prvog ekrana početne stranice

U širem prikazu naslov, uvodni opis i akcioni dugmići raspoređeni su levo, a logo desno. U užem prikazu logo i naslov su pored i centrirani, a opis i dugmići zauzimaju po jedan red. Pri promeni rasporeda čuvaju se postojeći čvorovi i napredak animacija.

## Primer integracije

```html
<section class="Hero">
  <div class="HeroRow">
    <img class="HeroMark" src="/logo.svg" alt="">
    <div class="H1 Start">
      <h1>WebC</h1>
      <div class="Brief">Nova razvojna paradigma za veštačku inteligenciju</div>
      <div class="BtnActions">
        <a class="Btn LgBtn Multiline Main" href="/zh/ui">Svi komponenti</a>
        <a class="Btn LgBtn Multiline" href="/zh/doc/dev">Dokumentacija</a>
      </div>
    </div>
  </div>
</section>
```

## Ključne tačke korišćenja

- Komponenta obezbeđuje samo stilizovanje; ne treba pozivati funkciju montaže. Logo može biti slika ili kontejner sa platnom. Interakcija i čišćenje su u nadležnosti korisnika.
- Uvodni opis i akciona zona mogu se izostaviti. Na užem ekranu dva dugmića su jednake širine, a jedini dugmić zauzima celu akcionu zonu. Dugi tekstovi mogu prelomiti red.
- U korenskom čvoru postavite `--hero-title` i `--hero-title-sm` za prilagođavanje veličine naslova na širokom i užem ekranu. Glavni dugmić koristi `--bg-main`.

## Корискење логотипа бренда

Dodati `Branded` na koren čvor, koristiti `<h1><span>Naziv brenda</span></h1>` da se zadrži tekst naslova i postaviti `--hero-aspect` na odnos širine i visine logotipa. Izvor SVG koda logotipa se uvozi preko JS `?raw` i prosleđuje u [Word3d](../../../Word3d/i18n/zh/README.md); `--hero-word` se više ne koristi. Na uženim ekranima, od ukupne širine oduzme se razmak, podeli se na odnos širine i visine logotipa plus jedan, čime se dobija zajednička visina ikone i logotipa. Ako ikona ima jednaku providnu marginu sa svih četiri strane, koristiti `--hero-inset` da se označi udeo margine po jednoj strani. Na širim ekranima, ikona se poreda prema visini sadržaja sa leve strane, a dimenzije se ograničavaju kad prostora nije dovoljno. Štampanje i forsirani mode boja prikazuju originalni naslov.

`--hero-wide` i `--hero-narrow` redom kontrolišu maksimalnu širinu tekstualne oblasti za kineski na širokom ekranu, odnosno cele grupe sadržaja na uskom ekranu. Za uvod, `--hero-ink` i `--hero-edge` kontrolišu boju lica znakova i donje ivice. Šablon na korenskom čvoru, u skladu sa trenutnom dužinom prevoda, obezbeđuje `--hero-chars` kao početnu vrednost prvog ekrana; kada se omogući `heroView`, istovremeno se montira čisto skript komponenta [textFit](../../../textFit/i18n/zh/README.md), koja pomoću merenja na vanekranskom kanvasu i dinamičkog programiranja automatski izračunava `--hero-size` koji najbolje pristaje širini za svaki jezik. Kineski znakovi pune širine imaju minimum 16 piksela, na uskom ekranu najviše 22 piksela, na širokom najviše 26 piksela, a kratke rečenice se poravnavaju prazninom između znakova.

Kada naslov treba da prati pokret ikone, koristiti strukturu naslova iz [Trodimenzionalni logotip](../../../Word3d/i18n/zh/README.md). Statična rezervna slika se prosleđuje preko JS iz [Stage3d](../../../Stage3d/i18n/zh/README.md) i montuje se po potrebi. [Trodimenzionalni opis](../../../Text3d/i18n/zh/README.md) se crta po redosledu čitanja i sinhronizovano se boji zajedno sa logotipom. Kada su dinamički efekti isključeni, prikazuje se originalni prevod.
