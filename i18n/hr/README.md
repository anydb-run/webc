# webc

Minimalistički sustav funkcionalnih web-komponenti bez okvira i prateći alatni lanac za izgradnju.

Svaka komponenta pohranjuje izvorni kod, stilove, viš

Na temelju [oxc-parser](https://www.npmjs.com/package/oxc-parser) rešava se `$i18n` pozivi u fazi kompilacije; u razvoju se rečnici uzimaju po imenu ključa, u produkciji po indeksu niza, a pri promjeni jezika tekst sučelja osvježava se na mjestu bez ponovnog učitavanja stranice.

Tijekom razvoja pojmovi se po komponenti učitavaju

## Vodič za razvoj

- [Proces razvoja komponenti](./dev.md): arhitektura s četiri razine ponovne uporabe, izrada okvira, pisanje logike i proces prihvaćanja
- [Smjernice za stilove i besšavni dizajn](./styl.md): osnovni sustavi `Lg`/`Bg`/`Btn`, zaštita od sukoba naziva klasa i specifikacija tekućeg stakla
- [Vodič za pisanje i debug demonstracija](./demo.md): pregled bez backenda, višeznačnost po potrebi, vruće ažuriranje i popis provjera u pregledniku
- [Višeznačnost tijekom kompilacije i smjernice za dokumentaciju](./i18n.md): format pojmova, makro `$i18n`, reaktivno osvježavanje dinamičkih izvora podataka i prevođenje

## Instalacija

Globalna instalacija naredbenog alata (prije toga treba instalirati [Bun](https://bun.sh/)):

```sh
bun i -g @webc.site/cli
```

Pri razvoju iz izvornog koda ovog spremišta, nakon instalacije ovisnosti možete pokretati putem skripte:

```sh
bun i
bun dev
bun test
```

## Uporaba

Izrada komponente, pokretanje pregleda demonstracijske stranice, izrada samostalnog paketa komponente u dva koraka i preuzimanje u projekt koji ga koristi:

```sh
# Izrada okvira za novu komponentu
webc new Alert

# Pokretanje pregleda demonstracijske stranice sa svim komponentama (u pregledniku otvorite http://127.0.0.1:3000)
webc dev

# Pokretanje izoliranog debuga jedne komponente (u pregledniku otvorite http://127.0.0.1:3000)
webc dev Copy

# Izrada i lokalni pregled samostalne statičke demonstracijske stranice (HTML + Islands + jezični paketi s lenjim učitavanjem)
webc site --preview

# Korak 1: izrada preuzimljivih komponenti čitljivog koda bez ovisnosti o npm-u u dist/dl
webc dl

# Korak 2: izrada dvoslojnog paketa (interni URL i npm objava) iz dist/dl u dist/pub
webc pub

# Preuzmi komponente i njihove ovisnosti iz CDN-a ili lokalnog direktorija bez npm-a u ext/webc (bez izmjene package.json)
webc add Copy Toast
```

Možete također izravno u pregledniku ili u frontend kodu uvesti proizvod izrade s drugog koraka putem internetskog URL-a (komponente za čisti stil uvode se samo radi sporednih učinaka):

```js
import Copy from 'https://cdn.jsdmirror.com/npm/@webc.site/ui@0.1.0/Copy.js'
import 'https://cdn.jsdmirror.com/npm/@webc.site/ui@0.1.0/Load.js'
```

## Struktura paketa

- [@webc.site/3d](../../pkg/3d/): WGSL kompresor shadera, Rspack loader i WebGPU validacijski benchmark alat, vidi [dokumentaciju 3D alata](../../pkg/3d/i18n/zh/README.md)
- [@webc.site/cli](../../pkg/cli/): naredbeni alat koji integrira izradu okvira, debug, prevođenje, izradu u dva koraka, preuzimanje bez npm-a i pakiranje statičke stranice
- [@webc.site/compile](../../pkg/compile/): kompajler AST-a za `$i18n`, skener ovisnosti pri uvozu i provjeravač kompilacije jezičnih paketa `.nt`
- [@webc.site/pugc](../../pkg/pugc/): Pug kompajler za predloške, generira funkcije za renderiranje HTML-a na strani poslužitelja i module za inkrementalni DOM na strani preglednika
- [@webc.site/rsbuild](../../pkg/rsbuild/): dodatak za [Rsbuild](https://rsbuild.dev/) koji integrira provjeru Stylusa, generator zajedničkog početnog koda i pretvorbu kompilacije `$i18n`
- [@webc.site/site](../../pkg/site/): engine za statičke web-mjesta i demo moduli na temelju Puga i Markdowna, vidi [Sučelje za izgradnju web-mjesta](../../pkg/site/i18n/zh/README.md)

## Katalog komponenti

- `ui/<naziv_modula>/`: svi moduli prve klase koji se mogu zasebno pozvati i preuzeti ravnomjerno su raspoređeni ispod [ui/](../../ui/):
  - Čisti JS alati (camelCase imenovanje, npr. [dom](../../ui/dom/), [key](../../ui/key/), [lazyMount](../../ui/lazyMount/), [link](../../ui/link/), [router](../../ui/router/), [rx](../../ui/rx/), [scrollHide](../../ui/scrollHide/), [scrollSpy](../../ui/scrollSpy/), [store](../../ui/store/) i dr.): zadano sadrže samo `_.js` i `i18n/<jezik>/README.md` (moduli koji zahtijevaju interaktivni prikaz, npr. `dom`, mogu sadržavati i `demo/`), bez `_.styl`
  - Osnovne stilske komponente (klasa `style`, nazivi u PascalCase): sadržavaju samo `_.styl` i ulaznu točku `_.js` bez ikakvog JS izvoza za sporedne učinke (uvozi vlastite stilove i ovisne osnovne stilove), izravno se poziva putem `import 'https://.../Load.js'`
  - Komponente za interakciju i postavljanje (klasa `ui`, nazivi u PascalCase): sadržavaju `_.js`, `_.styl`, `i18n/<jezik>/README.md` i `demo/`, izvoze sučelje za pričvršćivanje čistih funkcija
  - `i18n/<jezik>/_.nt`: jednoslojni ravni parovi ključ-vrijednost, s podrškom za interpolaciju predložaka [bfmt](https://www.npmjs.com/package/@i18n.site/bfmt)
  - `demo/`: zasebna ulazna točka za pregled i demonstracijski posebni pojmovi `demo/i18n/<jezik>/_.nt`; prilikom izrade paketa `dl`/`pub` i jezičnih paketa glavne stranice automatski se izoliraju i ne uključuju u početnu stranicu
- `site/`: sloj za sastavljanje demonstracijske stranice komponenti, vidjeti [site/](../../site/); na temelju [site.nt](../../site/site.nt) i predložaka Pug sastavlja okvir cijele stranice i interaktivne otoke

## Ugrađene komponente

### Osnovni stilovi

- [Badge](../../ui/Badge/): značka od tekućeg stakla
- [Bg](../../ui/Bg/): pozadina od glatkog svilenog platna s mekim sjajem
- [Btn](../../ui/Btn/): jedinstven sustav tipki od tekućeg stakla
- [DocGrid](../../ui/DocGrid/)：Stilovi mrežnog rasporeda dokumenata u dvije i tri stupca
- [Hero](../../ui/Hero/): adaptivna stilska postavka prvog ekrana početne stranice
- [Lg](../../ui/Lg/): osnovni materijali i dizajnerski tokeni tekućeg stakla
- [Load](../../ui/Load/): kružna CSS animacija učitavanja i kontejner za mjestašce

### Interaktivne komponente

- [Bar](../../ui/Bar/) gornji truk za napredovanje učitavanja s odloženim prikazom
- [Back](../../ui/Back/): kružna tipka za povratak od matiranog stakla
- [Box](../../ui/Box/): modalni iskačući okvir (s podrškom za prekrivač, tipku za zatvaranje i zatvaranje tipkom Esc)
- [BoxMd](../../ui/BoxMd/) prikaz višeezičkih Markdown dokumenata u dijalogu
- [Auth](../../ui/Auth/) upravljanje sesijama više korisničkih računa, po potrebi integracija prijave e-mailom, mobilnim brojem, trećom stranom, registracije i ponovnog postavljanja lozinke
- [Captcha](../../ui/Captcha/) Integracija CAPTCHA odabira klikom putem povratnog poziva, s podrškom za ugrađeni prikaz, dijaloški prozor i offline demonstraciju
- [Captcha.api](../../ui/Captcha.api/) Integracija CAPTCHA putem binarnog HTTP-a, uz primjer poslužne strane na Bunu
- [Card](../../ui/Card/): kartice i popisi od glatkog matiranog stakla
- [CmdTab](../../ui/CmdTab/)：Kontejner za prebacivanje kartica naredbene linije i izvora instalacije
- [Copy](../../ui/Copy/)：Komponenta gumba s ikonom za kopiranje jednim dodirom (s mjehurićkom značkom i automatskim poništavanjem)
- [Http404](../../ui/Http404/) ispravan interaktivnu stranicu 404 s poveznicom za povratak
- [I18n](../../ui/I18n/)：Gumb za prebacivanje više jezika i prozor za odabir s virtualnim pomicanjem
- [Input](../../ui/Input/)：Tekstualno polje s tekućim staklom i lebdećom oznakom (podrška RTL i stanje greške)
- [InputCode](../../ui/InputCode/) slanje koda za provjeru i praćenje odbrojavanja za ponovno slanje po računu
- [InputPassword](../../ui/InputPassword/) polje za unos lozinke s prebacivanjem između prikaza i skrivanja
- [Menu](../../ui/Menu/)：Navigacijski bočni izbornik s zamagljenim staklom
- [Nav](../../ui/Nav/)：Prozirna plutajuća fiksna gornja navigacijska traka
- [NavMenu](../../ui/NavMenu/)：Responzivna gornja navigacijska traka i mobilni klizni izbornik
- [LinkMenu](../../ui/LinkMenu/) Izbornik vanjskih linkova u gornjoj traci, podržava ikone platformi i izravan link
- [Pop](../../ui/Pop/)：Lagana komponenta plutajućeg staklenog mjehurićkog obavještenja
- [Scroll](../../ui/Scroll/)：Lagani kontejner s virtualnom preklapanom trakom za kretanje
- [Search](../../ui/Search/)：Globalna komponenta pretrage za upraviteljsku ploču naredbi (podrška za promjenu jezika bez osvježavanja)
- [DropMenu](../../ui/DropMenu/) otvaranje radnji putem trokutastog gumba, podržava navigaciju tipkovnicom i kontejner za pomicanje
- [DropChoice](../../ui/DropChoice/) jednobirni padajući izbornik s lijevim strelicom koja označava trenutnu opciju
- [DropGrid](../../ui/DropGrid/) otvaranje automatski raspoređenog izbornika ikona putem trokutastog gumba
- [DropBar](../../ui/DropBar/) skuplja gumbove s ikonama koji ne stanu u širinu reda u izbornik
- [Select](../../ui/Select/)：Tekuće staklo spušteni odabirač (podrška za dinamičko osvježavanje opcija)
- [Side](../../ui/Side/)：Klizna bočna ploča s zamagljenim staklom (lijevo/desno)
- [Tab](../../ui/Tab/)：Komponenta za prebacivanje kartica (podrška za besprijekorne udubljene kutove, ažuriranje kartica i trajno spremanje)
- [TagFilter](../../ui/TagFilter/) filtriranje kartica vremenske crte po oznakama
- [Timeline](../../ui/Timeline/)：Bočna vremenska crta bloga grupirana po godinama i mobilni klizni panel
- [Toast](../../ui/Toast/)：Slojevita lagana traka za obavještenja (podrška za redovno i stanje greške)
- [Toc](../../ui/Toc/)：Plutajuća ploča s sadržajem koja se ističe prateći pomicanje teksta

### Raspored sadržaja

- [Code](../../ui/Code/)：Svijetli kontejner za prikaz koda s kopiranjem jednim dodirom
- [H1](../../ui/H1/)：Centrirano metalno gradijentno zaglavlje
- [Md](../../ui/Md/)：Lagana sigurna komponenta za prikaz Markdowna (uključuje gumb za kopiranje kodnih blokova pri hidrataciji)
- [O](../../ui/O/)：Plavi prsten – podnaslov sekcije

### 3D imovina

- [Logo3d](../../ui/Logo3d/): 3D logotip na početnoj stranici web lokacije, s ulaznim kosim rezom, elastičnim hoverom i ponovnim puštanjem klikom
- [Stage3d](../../ui/Stage3d/): kontejner za preklop između 3D platna i statične rezervne slike
- [Text3d](../../ui/Text3d/): renderiranje trodimenzionalnog teksta u više jezika
- [TextReveal](../../ui/TextReveal/): animacija otkrivanja teksta po slovu i po riječi
- [Word3d](../../ui/Word3d/): trodimenzionalni logotip sinkroniziran s ikonicom

### Čisti JS alati

- [$i18n](../../ui/$i18n/) učitavanje jezičnih paketa, promjena jezika i pretplata na promjene stavki, vidi [Višeezički runtime](../../ui/$i18n/i18n/zh/README.md).

- [dom](../../ui/dom/) ponovna upotreba čvorova, događaja i funkcija odjave
- [ease](../../ui/ease/): napredak animacije, interpolacija i funkcije ubrzanja
- [key](../../ui/key/)：Određivanje stanja tipkovničkog ulaza i pokretanje za pristupačnost
- [lazyMount](../../ui/lazyMount/)：Odlagano spajanje visokotrošnih demoa ili modula pomoću presječnog vidnog polja
- [link](../../ui/link/)：Presretanje veza iste domene i označavanje vanjskih veza s `_blank`
- [markdown](../../ui/markdown/)：Parser Markdowna bez regularnih izraza i sigurni filter
- [math](../../ui/math/)：TeX prema MathML kompajler bez regularnih izraza, učitavanje na zahtjev
- [net](../../ui/net/): konfiguracija prefiksa web-mjestovnog API-ja, funkcije prijenosa i poziva pogreške HTTP
- [outTap](../../ui/outTap/)：Praćenje klikova izvan elementa
- [router](../../ui/router/) obrada klijentskog usmjeravanja, učitavanja stranica i promjene prikaza
- [rx](../../ui/rx/)：Minimalistički reaktivni kontejner vrijednosti i izvedena pretplata
- [scrollHide](../../ui/scrollHide/)：Skrivanje pri pomicanju dolje i prikaz pri pomicanju gore
- [scrollSpy](../../ui/scrollSpy/)：Praćenje pozicija naslova dokumenata pri pomicanju
- [store](../../ui/store/)：Lokalno trajno čitanje i pisanje ključ-valor parova
- [textFit](../../ui/textFit/): mjerenje na vanzaslonskom platnu i dinamičko planiranje prilagodbe veličine fonta
- [textSegment](../../ui/textSegment/): segmentiranje teksta po riječima i grafeemima
- [wgpu](../../ui/wgpu/): lake WebGPU izvršne primitive i dijeljeni shader fragmenti

## Testiranje i provjera

Izvođenjem `bun test` u korijenskom direktoriju repozitorija pokreće se kompletna sučesta, koja pokrivaju:

- `$i18n` ponovno pisanje u vremenu kompilacije, skeniranje ovisnosti, izolacija granica stavki u `demo/` i provjera `.nt`
- Vremenu izvođenja komponenti bez sučelja, parser Markdowna/MathML-a bez regularnih izraza i prebacivanje više jezika u stvarnom vremenu
- Dvokoračni distribucijski build (`dl` -> `pub` -> `add`), CLI tijek i izgradnja zasebne statičke prezentacijske stranice

## Postavke prijevoda

Kod izvođenja `webc tran` ili prijenosa `--tran` u naredbi za izgradnju, `.nt` stavke i dokumenti se prevode putem [@i18n.site/sdk](https://www.npmjs.com/package/@i18n.site/sdk).

Primjer [i18n.nt](../../i18n.nt) u korijenskom direktoriju repozitorija:

```nt
-
  dir: ./**/i18n
  from: zh
-
  dir: site/doc
  from: zh
```

- `dir`: maska za direktorije za skeniranje i prijevod
- `from`: kod izvornog jezika
- `to`: popis kodova ciljevnih jezika; ako je izostavljeno, prijevod se vrši na sva ugrađena ciljna jezika alata

Opis sučelja svake podpakete i kompletni popis parametara naredbenog retka pronađite u [CLI dokumentaciji](../../pkg/cli/i18n/zh/README.md).
