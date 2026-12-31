# WebC · Okvir za web-komponente

Minimalistički sistem funkcionalnih web-komponenti bez okvira i alatni lanac za statičku izgradnju sajtova na više jezika.

Svaki modul smešten je u zasebnom direktorijumu sa izvornim kodom, stilovima, jezičkim stavkama i ulazom za pregled. Može se izgraditi kao nativni ESM proizvod bez zavisnosti od npm-a, koji se može direktno preuzeti i izmeniti ili uvesti putem onlajn adrese.

Na osnovu [oxc-parser](https://www.npmjs.com/package/oxc-parser), pozivi `$i18n` se prerađuju tokom kompajliranja: tokom razvoja se tekst uzima po ključu, pri objavljivanju po indeksu, a pri promeni jezika tekst na interfejsu osvežava se na licu mesta.

## Brzi početak

Instalirajte globalni komandni alat (prvo instalirajte [Bun](https://bun.sh/)):

```sh
bun i -g @webc.site/cli
```

Inicijalizujte sajt, kreirajte komponente, pregledajte ih lokalno, uvozite javne komponente po potrebi i izgradite statički sajt:

```sh
# Иницијализујте нову локацију у директоријуму радног простора (истовремено клонирање/ажурирање webc и skill и аутоматско креирање симболичких линкова)
webc init my-site

# креирање оквира за нову компоненту
webc new Alert

# Pokretanje sajta za prikaz ili pregleda pojedinačne komponente (posetite http://127.0.0.1:3000)
webc dev
webc dev Copy

# Preuzimanje javnih komponenti i njihovih zavisnosti u ext/webc (bez menjanja package.json)
webc add Copy Toast

# Dvostepena izgradnja zasebnog paketa komponenti (dist/dl omogućava preuzimanje izvornog koda, a dist/pub onlajn uvoz i npm paket)
webc dl
webc pub

# Izgradnja i pregled statičkog sajta
webc site --preview
```

Proizvod izgrađen u drugom koraku može se uvesti direktno u pregledač ili frontend kod (komponente sa čistim stilovima uvoze se isključivo zbog sporednih efekata):

```js
import Copy from 'https://cdn.jsdmirror.com/npm/@webc.site/ui@0.1.0/Copy.js'
import 'https://cdn.jsdmirror.com/npm/@webc.site/ui@0.1.0/Load.js'
```

Tokom razvoja unutar repozitorijuma izvornog koda WebC-a:

```sh
bun i
bun dev
bun test
```

## Navigacija kroz dokumentaciju

Brzi početak:

- [Kreiranje i razvoj sajta](./start/init.md): instalacija alata, inicijalizacija sajta, odgovornosti direktorijuma i komande za lokalni razvoj
- [Konfiguracija sajta i organizacija dokumentacije](./start/site.md): rutiranje u `site.nt`, grupisanje putem `index.nt` i `name.md` te prebacivanje šablona
- [Ponovna upotreba komponenti i upravljanje mekim linkovima](./start/add.md): ponovna upotreba javnih komponenti putem mekih linkova i prenošenje zavisnosti pomoću `webc add`

Razvoj komponenti:

- [Proces razvoja komponenti](./guide/dev.md): arhitektura ponovne upotrebe na četiri nivoa, kreiranje podloge, pisanje logike i proces prihvatanja
- [Smernice za stilove i neometan dizajn](./guide/styl.md): osnovni sistemi `Lg`/`Bg`/`Btn`, sprečavanje sukoba naziva klasa i specifikacija tečnog stakla
- [Vodič za pisanje demonstracija i otklanjanje grešaka](./guide/demo.md): pregled bez backenda, višejezičnost po potrebi, vruće ažuriranje i lista za proveru u pregledaču
- [Višejezičnost tokom kompajliranja i smernice za dokumentaciju](./guide/i18n.md): format stavki, makro `$i18n`, ažuriranje dinamičkih izvora podataka i automatsko prevođenje pomoću `webc tran`
- [Stranica komponenti](../../ui/): pregled svih objavljenih modula i interaktivne demonstracije uživo

Izgradnja i saradnja:

- [Dvostepeno distribuiranje komponenti i onlajn uvoz](./ship/pack.md): `webc dl`, `webc pub`, onlajn uvoz putem URL-a i zasebno kompajliranje jezičkih stavki
- [Izgradnja i raspoređivanje statičkog sajta](./ship/deploy.md): tri režima — `page`, `s3` i `app`, generisanje indeksa i provere pre slanja
- [Saradnja sa veštačkom inteligencijom i specifikacija Skill-a](./ship/skill.md): automatsko povezivanje pomoću `webc.skill`, spisak specifikacija i zatvoreni ciklus saradnje

## Struktura paketa i direktorijumi

- [@webc.site/3d](../../pkg/3d/): kompresor WGSL šejdera, Rspack loader i alat za proveru WebGPU-a; detaljnije u [dokumentaciji alata za 3D](../../pkg/3d/i18n/zh/README.md)
- [@webc.site/cli](../../pkg/cli/): podloga za razvoj, otklanjanje grešaka, prevođenje, dvostepeno distribuiranje, preuzimanje komponenti i komandni alat za izgradnju sajtova; detaljnije u [dokumentaciji komandnog alata](../../pkg/cli/i18n/zh/README.md)
- [@webc.site/compile](../../pkg/compile/): kompajler sintaksnog stabla `$i18n`, skener zavisnosti i proveravač jezičkih paketa `.nt`
- [@webc.site/pugc](../../pkg/pugc/): izomorfni kompajler šablona Pug, koji generiše HTML za server i module za inkrementalni DOM u pregledaču
- [@webc.site/rsbuild](../../pkg/rsbuild/): dodatak za [Rsbuild](https://rsbuild.dev/) koji integriše proveru Stylus-a, generator početnih postavki i konverziju kompajliranja `$i18n`
- [@webc.site/site](../../pkg/site/): mehanizam za statičke sajtove i deljenje jezičkih paketa zasnovan na Pug-u i Markdownu; detaljnije u [interfejsu za izgradnju sajta](../../pkg/site/i18n/zh/README.md)

Odgovornosti direktorijuma:

- `ui/<naziv_modula>/`: svi moduli prvog reda koji se mogu nezavisno pozivati i preuzimati, podeljeni na alate sa čistim JS-om (nazivi u malom kameleovom formatu), osnovne stilove (nazivi u velikom kameleovom formatu, ulazne tačke sa isključivo stilskim sporednim efektima) i interaktivne, rasporedne i 3D komponente (nazivi u velikom kameleovom formatu, sa `demo/` i `i18n/<jezik>/`). Kompletnu listu pogledajte na [stranici komponenti](../../ui/).
- `site/`: sloj za sastavljanje sajta za prikaz, koji na osnovu [site.nt](../../site/site.nt) i Pug šablona sastavlja celokupnu strukturu sajta i interaktivna ostrva.

## Specifikacija Skill-a namenjena veštačkoj inteligenciji

Заједнички репозиторијум за стандарде `webc.skill` садржи концизна правила намењена агентима за програмирање; извршавање `webc init my-site` или покретање `bun i` у изведеној локацији (што покреће `webc hook install`) у оба случаја истовремено клонира/ажурира родитељске директоријуме `../webc` и `../skill` и аутоматски креира релативне симболичке линкове. Потпуни списак стандарда и поступци сарадње погледају се у [Сарадња у области вештачке интелигенције и стандарди за Skill](./ship/skill.md), а пре развоја можете директно погледати [Брзи преглед уграђених компоненти](../../skill/ls.md).

## Тестирање и верификација

U korenu repozitorijuma izvršite `bun test` i `bun run check` kako biste obuhvatili prepravljanje `$i18n` tokom kompajliranja, izolaciju granica zavisnosti, radno okruženje komponenti bez glave, parsere Markdown/MathML, izgradnju dvostepenog distribuiranja i izgradnju statičkog sajta. Za upotrebu prevođenja i raspoređivanja detaljnije pogledajte [Višejezičnost tokom kompajliranja i smernice za dokumentaciju](./guide/i18n.md), [Izgradnju i raspoređivanje statičkog sajta](./ship/deploy.md) i [Dokumentaciju komandnog alata](../../pkg/cli/i18n/zh/README.md).
