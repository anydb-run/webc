# Kombinovanie nastavení účtu podľa potreby

Pomocou `init(load)` vytvorte stránku nastavení a polia pridávajte pomocou `push` v poradí zobrazovania. Každá inštancia má samostatnú konfiguráciu; polia, ktoré nepridáte, sa nezobrazia. Minimálna konfigurácia vyžaduje iba jedno pole.

```js
const settings = init(load).push(nameField(rename))
```

Po otvorení stránky nastavení sa najprv zobrazí `Load` a po pripravení údajov prehľad. Ponuka a potvrdzovací dialóg odstránenia sa načítajú až pri otvorení zoznamu kontaktov; počas načítavania sa zobrazuje `Load`. Komponenty na zadanie telefónneho čísla, overovacieho kódu, hesla alebo orezávanie obrázka sa načítajú až pri prechode na stránku úprav. Počas čakania sa môžete vrátiť; oneskorené výsledky neprečítajú aktuálnu stránku.

Prepínač „Už existuje avatar“ v ukážke slúži na porovnanie dvoch spôsobov vstupu – nahrania a orezania. Po vypnutí a opätovnom zapnutí sa obnoví naposledy uložený avatar. Prepínač ovplyvňuje iba ukážku; pri integrácii sa stav zobrazenia určuje podľa adresy avatara v údajoch.

## Kombinované polia

`push(...field_li)` vracia tú istú funkciu pripojenia, takže podporuje reťazové volania. Polia pridané počas otvorenej stránky zostanú vrátane existujúcich vstupov a odpočítavania overovacieho kódu.

```js
const settings = init(load)
  .push(avatarField(upload), nameField(rename))
  .push(emailField(sendEmail, saveEmail, primaryEmail, removeEmail))
  .push(phoneField(sendPhone, savePhone, primaryPhone, removePhone))
  .push(passwordField(changePassword))

const off = initAuth(accountLi, switchAccount, signout, signoutAll, forget, settings)
```

`initAuth` je `init` komponentu [Auth](https://webc.site/zh/ui/Auth). Môžete tiež priamo zavolať `const unmount = settings(dom, uid, onSaved, onBack)`. Ak sa prenesie `onBack`, na domovskej stránke sa zobrazí tlačidlo späť. Po úspešnom uložení sa zavolá voliteľný `onSaved`, ktorý externému prostrediu oznámi aktualizáciu zoznamu účtov. Pri opustení stránky zavolajte `unmount()`.

## Spôsob úprav

- Ak avatar neexistuje, zobrazí sa položka „Avatar“. Kliknutím na text alebo ceruzku môžete priamo vybrať obrázok. Ak už avatar existuje, kliknutím na obrázok alebo ceruzku otvoríte [ImgCrop](https://webc.site/zh/ui/ImgCrop), kde ho môžete znova orezať alebo vymeniť. Avatar sa aktualizuje až po uložení.
- Používateľské meno sa upravuje priamo na mieste pomocou [InlineEdit](https://webc.site/zh/ui/InlineEdit). Enter uloží zmeny a Esc ich zruší.
- Heslo a kontaktné údaje sa upravujú na samostatných stránkach. Po návrate sa neodoslaný obsah zahodí. Domovská stránka nastavení zobrazuje iba hlavnú e-mailovú adresu a hlavné telefónne číslo.

## Načítanie údajov

`load(uid, signal)` vracia `[používateľské meno, zoznam e-mailov, zoznam telefónnych čísel, adresa avatara, či je nastavené heslo]`. Každý kontaktný údaj má tvar `[hodnota, či je hlavná]`. Z každého typu kontaktu môže byť iba jedna hlavná položka; prázdny zoznam sa predstavuje ako `[]` a chýbajúci avatar ako prázdny reťazec. Heslo sa nevracia.

```js
const profile = [
  'Mira',
  [['mira@example.com', true], ['work@example.com', false]],
  [['+8613900000000', true]],
  '/avatar/mira.webp',
  true
]
```

`uid` je ID používateľa riadka, pre ktorý sa otvárajú nastavenia, a môže sa líšiť od aktuálneho účtu. Server má podľa tohto ID overiť prihlásenie a oprávnenia na vykonávanie operácií. V prípade zlyhania načítania ho možno zopakovať; po opustení stránky nastavení sa načítanie zruší a oneskorené výsledky sa ignorujú.

## Ukladanie údajov

Spätné volanie môže priamo vrátiť výsledok alebo Promise. Okrem nahrávania a odosielania overovacieho kódu sa pri úspešnom uložení vracia `1`, pri zamietnutí `0` a pri chybe požiadavky sa chyba priamo vyvolá. V prípade zlyhania zostávajú zadané hodnoty zachované. Počas ukladania nie je povolené opakované odoslanie. Po vrátení alebo zatvorení dialógového okna sa odoslané operácie dokončia; po úspechu sa externé prostredie stále upozorní na aktualizáciu.

- `rename(uid, name)` uloží používateľské meno po odstránení medzier na začiatku a konci. Zodpovedá zobrazenému menu v zozname účtov.
- `upload(uid, file)` prijme orezaný súbor PNG s rozmermi 512 × 512. V prípade úspechu vráti adresu avatara, ktorú možno zobraziť, a v prípade zlyhania prázdny reťazec. Zobrazenie avatara možno prispôsobiť pomocou `avatarField(upload, renderAvatar)`, pričom `renderAvatar(dom, url)` vracia funkciu odmontovania. Adresa avatara musí byť čitateľná pre plátno. Ak je zobrazovaná hodnota identifikátorom zdroja, možno predať tretí parameter `source(value, container)`, ktorý vráti adresu obrázka čitateľnú pre plátno.
- Štvrtý parameter `avatarField(upload, renderAvatar, source, min_size)` určuje minimálnu dĺžku strany orezania na pôvodnom obrázku. Predvolene sa obrázok zobrazuje v dvojnásobnom meradle, pričom sa zachová 256 pixelov. Pri použití predvoleného vykresľovania možno zápis upraviť na `avatarField(upload, undefined, undefined, 320)`. Ak sa obrázok nepodarí dekódovať alebo nemá dostatočné rozmery, nemožno ho uložiť.
- `changePassword(uid, current, next)` zmení heslo. Pri prvom nastavení hesla je `current` prázdny reťazec. Rozhranie dvakrát overí nové heslo a server overí súčasné aj nové heslo.

## Viac e-mailových adries a telefónnych čísel

Oba typy kontaktných údajov používajú rovnaké ovládanie. Pri prvom kliknutí na ceruzku sa údaj priamo pridá. Ak už existuje, kliknutie na ceruzku otvorí zoznam správy, v ktorom možno tlačidlom plus v dolnej časti pridať ďalšie položky. Každú položku možno upravovať. V ponuke ostatných položiek možno nastaviť hlavnú položku alebo potvrdiť odstránenie. Ak chcete odstrániť hlavnú položku, najprv nastavte inú položku ako hlavnú.

- `send(uid, value, signal)` odošle overovací kód na novú e-mailovú adresu alebo telefónne číslo a vráti počet sekúnd čakania pred ďalším odoslaním. Pri zlyhaní odoslania sa vyvolá výnimka. Zrušenie úprav odoslanie zastaví. Telefónne čísla obsahujú medzinárodnú predvoľbu, napríklad `+8613900000000`.
- `save(uid, previous, value, code)` overí a pridá alebo nahradí kontaktný údaj. Pri pridávaní je `previous` prázdny reťazec a prvá položka sa automaticky stane hlavnou. Pri nahrádzaní sa zachová predchádzajúci hlavný stav.
- `primary(uid, value)` nastaví uvedenú hodnotu ako jedinú hlavnú položku daného typu. Pôvodná hlavná položka zostane ako bežná položka.
- `remove(uid, value)` odstráni nepovinnú položku.

## Rozšírenie

`settings.push(customField)` pridá vlastný komponent. `customField(dom, uid, profile, onSaved, open)` prijme uzol pripojenia, ID používateľa, aktuálne údaje, spätné volanie aktualizácie a funkciu na otvorenie podstránky. Komponent môže kombinovať [EditRow](https://webc.site/zh/ui/EditRow). Po úspešnom uložení zavolá `onSaved?.()` a vráti funkciu odmontovania, ktorá uvoľní jeho vlastné odpočúvače a prostriedky.

Volaním `open(view)` prejdete na podstránku. `view(body, setTitle, back)` pripojí obsah do `body`, `setTitle(text)` aktualizuje nadpis a vráti funkciu odmontovania. Po úspešnom uložení alebo zrušení sa zavolá `back()`. Pri viacerých úrovniach stránok možno pomocou `open(view, previous)` určiť, ako sa má predchádzajúca stránka znovu vytvoriť; ak sa parameter vynechá, otvorí sa domovská stránka nastavení.
