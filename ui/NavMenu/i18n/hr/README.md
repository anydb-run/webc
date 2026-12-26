# NavMenu – responsivni gornji navigacijski izbornik

Na stolnom uređaju vodoravno prikazuje nezavisne navigacijske poveznice u obliku staklenih kapsula (ponovno koristi `.BtnP` komponente `Btn`, iste visine i izgleda kao desna `.BtnC`, a trenutačno odabrana stavka `.A` označena je udubljenom sjenom). Kada širina prikaza bude `<= 700px`, automatski se prebacuje u kružnu hamburger tipku. Prvim klikom po potrebi se učitava bočna ladicna navigacija `ui/Side`, a podržan je i HTML popis poveznica `<a>` s progresivnom hidratacijom i statičkim renderiranjem.

## Ključne točke integracije

Pozovite `NavMenu(dom, pop_dom?, onPick?)` radi pričvršćivanja; vraća `[init, setActive, unmount]`. Funkcijom `init(items, active?)` istodobno postavljate poveznice i trenutačnu stranicu, a svaka stavka zahtijeva samo `[label, href]`. Trenutačna stranica može biti adresa poveznice ili indeks počevši od 0; ako se izostavi, zadržava se prethodni izbor. Za zasebno mijenjanje trenutačne stranice upotrijebite `setActive(key)`.

Stolna navigacija i mobilna ladica koriste istu opcionalnu funkciju `onPick(href, index, label)`, koja ne mora vraćati vrijednost. Ako se prenese povratna funkcija, aplikacija sama obrađuje prijelaz. Za statičku navigaciju pozovite `navMenuHydrate` radi povezivanja već postojećih poveznica, a pri uklanjanju pozovite vraćenu funkciju za čišćenje.

## Upotreba

```js
import NavMenu, { navMenuHydrate } from '@webc.site/ui/NavMenu.js'

// Klijentsko renderiranje
const [init, setActive, unmount] = NavMenu(nav_left, document.body)
init([
  ['Početna', '/zh/'],
  ['Dokumentacija', '/zh/doc/dev'],
  ['Komponente', '/zh/ui/']
], '/zh/')

// SSG statički HTML s postupnom hidratacijom (zadržava se izravan izlaz <a> tagova za SEO)
const un = navMenuHydrate(document.getElementById('NavMenu'), document.body)
```

## Svojstva

- Na stolnom pregledniku `.NavList > .NavLink.BtnP` i u mobilnoj ladici `.NavDrawer > .NavLink` dijele isti status.
- Stil poveznica na stolnom pregledniku u potpunosti potječe iz `.BtnP`, bez dodatnog okvira; lijevi rub poravnan je s rubom sadržaja stranice `.PageW`, pa nije potrebna kompenzacija negativnim marginom.
- Podržava izravan izlaz prethodno renderiran putem SSG-a te klijentsko renderiranje na webu

## Parametri i izvozi

- Zadani izvoz je `NavMenu(dom, pop_dom = null, onPick = null)`, koji vraća `[init, setActive, unmount]`. `pop_dom` je spremnik za pričvršćivanje mobilne ladice; ako se izostavi, upotrebljava se korijenski čvor izbornika.
- `init(items, active = prethodni izbor)` postavlja popis poveznica i trenutačnu stavku. Svaka stavka je `[label, href]`, a za `active` se može prenijeti adresa poveznice ili indeks počevši od nule.
- `setActive(indexOrHref)` ažurira trenutačnu stavku i zatvara mobilnu ladicu. `onPick(href, index, label)` pokreće se pri kliku na stolnoj verziji ili u ladici; trenutačna stavka već je ažurirana prije poziva, a izvorni prijelaz spriječen je.
- Imenovani izvoz `navMenuHydrate(root, pop_dom = $root(), onPick = null)` preuzima unaprijed renderirani `.NavMenu`. `pop_dom` je prema zadanoj postavci korijenski čvor stranice, a vraća se funkcija za uklanjanje. Ako nedostaju tipke ili popis, vraća se prazna funkcija.
