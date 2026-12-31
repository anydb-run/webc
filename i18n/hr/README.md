# WebC · Okvir za webkomponente

Minimalistički sustav funkcionalnih webkomponenti bez okvira te alatni lanac za izradu statičnih web-mjesta na više jezika.

Svaki modul u vlastitom imeniku pohranjuje izvorni kod, stilove, jezične izraze i ulaznu točku za pregled. Može se izgraditi u izvorni ESM proizvod s nulom ovisnosti o npm, koji se može izravno preuzeti i izmijeniti ili uvesti putem internetske adrese.

Kompilator koristi [Yuku](https://www.npmjs.com/package/yuku) za prepoznavanje i preoblikovanje poziva `$i18n`. Tijekom razvoja termini se dohvaćaju po nazivima tipki, pri objavi po indeksima, a pri promjeni jezika tekst sučelja osvježava se na mjestu.

## Brzi početak

Instalirajte globalni alat za naredbenu liniju (prvo je potrebno instalirati [Bun](https://bun.sh/)):

```sh
bun i -g @webc.site/cli
```

Inicijalizirajte web-mjesto, izradite komponente, pregledajte ih lokalno te po potrebi uveste javne komponente i izgradite statično web-mjesto:

```sh
# Inicijalizacija nove stranice u direktoriju radnog prostora (istodobno kloniranje/ažuriranje webc-a i skill-a te automatsko stvaranje mekih poveznica)
webc init my-site

# Izrada okvira za novu komponentu
webc new Alert

# Pokrenite pregled web-mjesta ili pregled pojedinačne komponente (posjetite http://127.0.0.1:3000)
webc dev
webc dev Copy

# Preuzmite javne komponente i njihove ovisnosti u ext/webc (bez izmjene package.json)
webc add Copy Toast

# U dva koraka izgradite zaseban paket komponenti (dist/dl omogućuje preuzimanje izvornog koda, a dist/pub internetski uvoz i npm paket)
webc dl
webc pub

# Izgradite i pregledajte statično web-mjesto
webc site --preview
```

Proizvod izgrađen u drugom koraku može se izravno uvesti u preglednik ili frontend kod (komponente s čistim stilovima uvoze se samo radi sporednih učinaka):

```js
import Copy from 'https://cdn.jsdmirror.com/npm/@webc.site/ui@0.1.0/Copy.js'
import 'https://cdn.jsdmirror.com/npm/@webc.site/ui@0.1.0/Load.js'
```

Prilikom razvoja u spremištu izvornog koda WebC-a:

```sh
bun i
bun dev
bun test
```

## Navigacija dokumentacijom

Brzi početak:

- [Izrada i razvoj web-mjesta](./start/init.md): instalacija alata, inicijalizacija web-mjesta, namjena imenika i naredbe za lokalni razvoj
- [Konfiguracija web-mjesta i organizacija dokumentacije](./start/site.md): rute u `site.nt`, grupiranje putem `index.nt` i `name.md` te prevođenje predložaka
- [Ponovna uporaba komponenti i upravljanje mekim poveznicama](./start/add.md): ponovna uporaba javnih komponenti i prijenos ovisnosti putem mekih poveznica s `webc add`

Razvoj komponenti:

- [Postupak razvoja komponenti](./guide/dev.md): arhitektura ponovne uporabe na četiri razine, izrada okvira, pisanje logike i postupak prihvaćanja
- [Smjernice za stilove i neometan dizajn](./guide/styl.md): osnovni sustavi `Lg`/`Bg`/`Btn`, sprečavanje sukoba klasa i smjernice za tekuće staklo
- [Vodič za pisanje i otklanjanje pogrešaka u demonstracijama](./guide/demo.md): pregled bez poslužitelja, višeznačnost po potrebi, vruće ažuriranje i popis provjera u pregledniku
- [Višejezičnost tijekom kompilacije i smjernice za dokumentaciju](./guide/i18n.md): format jezičnih izraza, makro `$i18n`, ažuriranje dinamičkih izvora podataka i automatsko prevođenje s `webc tran`
- [Stranice komponenti](../../ui/): pregled svih objavljenih modula i interaktivne demonstracije uživo

Izgradnja i suradnja:

- [Dvokoračna distribucija komponenti i internetski uvoz](./ship/pack.md): `webc dl`, `webc pub`, internetski uvoz putem URL-a i zasebna kompilacija jezičnih izraza
- [Izgradnja i implementacija statičnih web-mjesta](./ship/deploy.md): tri načina — `page`, `s3` i `app` — generiranje indeksa i provjere prije slanja
- [Suradnja s umjetnom inteligencijom i specifikacija Skill](./ship/skill.md): automatsko povezivanje s `webc.skill`, popis specifikacija i zatvoreni krug suradnje

## Struktura paketa i imenika

- [@webc.site/3d](../../pkg/3d/): kompresor WGSL shadera, Rspack učitavač i alat za provjeru WebGPU-a; više informacija potražite u [dokumentaciji trodimenzionalnih alata](../../pkg/3d/i18n/zh/README.md)
- [@webc.site/cli](../../pkg/cli/): okviri za razvoj, otklanjanje pogrešaka, prevođenje, dvokoračna distribucija, preuzimanje komponenti i naredbena linija za izradu web-mjesta; više informacija potražite u [dokumentaciji naredbene linije](../../pkg/cli/i18n/zh/README.md)
- [@webc.site/compile](../../pkg/compile/): kompilator sintaktičkog stabla `$i18n`, skener ovisnosti i provjeravač jezičnih paketa `.nt`
- [@webc.site/pugc](../../pkg/pugc/): izomorfni kompilator predložaka Pug koji generira HTML za poslužitelj i module inkrementalnog DOM-a za preglednik
- [@webc.site/rsbuild](../../pkg/rsbuild/): dodatak za [Rsbuild](https://rsbuild.dev/) koji integrira provjeru Stylus, generator pokretača i pretvorbu kompilacije `$i18n`
- [@webc.site/site](../../pkg/site/): mehanizam za statična web-mjesta i višeznačne pakete na temelju Pug i Markdown; više informacija potražite u [interfejsu za izgradnju web-mjesta](../../pkg/site/i18n/zh/README.md)

Namjena imenika:

- `ui/<naziv_modula>/`: svi moduli prve razine koji se mogu zasebno pozvati i preuzeti, podijeljeni na alate s čistim JS-om (nazivi u malom kamel-pisu), osnovne stilove (nazivi u velikom kamel-pisu, ulazne točke s čistim sporednim učincima stilova) te interaktivne, rasporedne i trodimenzionalne komponente (nazivi u velikom kamel-pisu, s `demo/` i `i18n/<jezik>/`). Potpuni popis nalazi se na [stranici komponenti](../../ui/).
- `site/`: sloj za sastavljanje web-mjesta za prikaz, koji na temelju [site.nt](../../site/site.nt) i predložaka Pug sastavlja cijeli okvir web-mjesta i interaktivne otoke.

## Specifikacija Skill za umjetnu inteligenciju

Zajedničko spremište specifikacija `webc.skill` sadrži osmišljena pravila za programske agente. Izvršavanje naredbe `webc init my-site` ili pokretanje `bun i` u podređenom mjestu (čime se pokreće `webc hook install`) istodobno će klonirati ili ažurirati nadređene direktorije `../webc` i `../skill` te automatski uspostaviti relativne meke poveznice. Potpuni popis specifikacija i tijek suradnje navedeni su u [Suradnja s umjetnom inteligencijom i specifikacije Skill-a](./ship/skill.md). Prije razvoja u korijenskom direktoriju WebC-a pokrenite [`./misc/compList.js`](../../misc/compList.js) kako biste pregledali postojeće komponente.

## Testiranje i provjera

U korijenu spremišta izvršite `bun test` i `bun run check` kako biste proveli testiranje koje obuhvaća prepravljanje `$i18n` tijekom kompilacije, izolaciju granica ovisnosti, radno vrijeme komponenti bez glave, parsere Markdown i MathML, izgradnju dvokoračnom distribucijom te izgradnju statičnih web-mjesta. Upotrebu za prevođenje i implementaciju detaljno opisuju [višejezičnost tijekom kompilacije i smjernice za dokumentaciju](./guide/i18n.md), [izgradnja i implementacija statičnih web-mjesta](./ship/deploy.md) te [dokumentacija naredbene linije](../../pkg/cli/i18n/zh/README.md).
