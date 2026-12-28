# Po potrebi združite nastavitve računa

S `init(load)` ustvarite stran z nastavitvami in polja v prikaznem vrstnem redu dodajte s `push`. Vsaka instanca je konfigurirana neodvisno; polja, ki niso dodana, se ne prikažejo. Za minimalno konfiguracijo zadostuje eno polje.

```js
const settings = init(load).push(nameField(rename))
```

Ob odprtju strani z nastavitvami se najprej prikaže `Load`, ko so podatki pripravljeni, pa se prikaže pregled. Meni in potrditveno okno za brisanje se naložita šele ob odprtju seznama kontaktov; med nalaganjem se prikaže `Load`. Komponente za vnos telefonske številke, potrditvene kode, gesla ali obrezovanje slike se naložijo šele ob prehodu na stran za urejanje. Med čakanjem se lahko vrnete; zamujeni rezultati ne bodo prepisali trenutne strani.

Stikalo »Že obstaja profilna slika« v predstavitvi služi primerjavi med vnosom z nalaganjem in obrezovanjem. Če ga po izklopu znova vklopite, se obnovi nazadnje shranjena profilna slika. Stikalo vpliva le na predstavitveno različico; pri vključitvi stanje prikaza določa naslov profilne slike iz podatkov.

## Združena polja

`push(...field_li)` vrne isto funkcijo za priklop, zato omogoča verižno klicanje. Če polja dodate med odprto stranjo, se obstoječi vnosi in odštevanje za potrditvene kode ohranijo.

```js
const settings = init(load)
  .push(avatarField(upload), nameField(rename))
  .push(emailField(sendEmail, saveEmail, primaryEmail, removeEmail))
  .push(phoneField(sendPhone, savePhone, primaryPhone, removePhone))
  .push(passwordField(changePassword))

const off = initAuth(accountLi, switchAccount, signout, signoutAll, forget, settings)
```

`initAuth` je `init` iz [Auth](https://webc.site/zh/ui/Auth). Možno je tudi neposredno klicanje `const unmount = settings(dom, uid, onSaved, onBack)`. Če predate `onBack`, se na začetni strani prikaže gumb za vračilo. Po uspešnem shranjevanju se pokliče izbirna funkcija `onSaved`, ki zunanji sistem obvesti za osvežitev seznama računov. Ob zapustitvi strani pokličite `unmount()`.

## Načini urejanja

- Če profilne slike ni, se prikaže »Profilna slika«; s klikom na besedilo ali svinčnik lahko neposredno izberete sliko. Če profilna slika že obstaja, vas klik na sliko ali svinčnik preusmeri v [ImgCrop](https://webc.site/zh/ui/ImgCrop), kjer jo lahko znova obrežete ali zamenjate. Profilna slika se posodobi šele po shranjevanju.
- Uporabniško ime se ureja na mestu s [InlineEdit](https://webc.site/zh/ui/InlineEdit). Enter shrani, Esc prekine urejanje.
- Geslo in kontaktne podatke se urejajo na ločenih straneh. Ob vračilu se zavrnejo neposlane spremembe. Začetna stran z nastavitvami prikazuje samo glavni e-poštni naslov in glavno telefonsko številko.

## Branje podatkov

`load(uid, signal)` vrne `[uporabniško ime, seznam e-poštnih naslovov, seznam telefonskih številk, naslov profilne slike, ali je geslo že nastavljeno]`. Vsak kontakt je podan kot `[vrednost, ali je glavna]`. Vsaka vrsta kontakta ima eno glavno vrednost; prazni seznam se predstavi kot `[]`, odsotnost profilne slike pa kot prazno besedilo. Gesla ne vračajte.

```js
const profile = [
  'Mira',
  [['mira@example.com', true], ['work@example.com', false]],
  [['+8613900000000', true]],
  '/avatar/mira.webp',
  true
]
```

`uid` je ID uporabnika, ki ustreza vrstici, iz katere so bile odprte nastavitve, in se lahko razlikuje od trenutnega računa. Strežnik mora glede na ta ID preveriti prijavo in dovoljenja za izvajanje dejanj. Če nalaganje ne uspe, ga lahko poskusite znova; ob zapustitvi strani z nastavitvami se nalaganje prekine, zamujeni rezultati pa se prezrejo.

## Shranjevanje podatkov

Povratni klic lahko neposredno vrne rezultat ali Promise. Razen pri nalaganju in pošiljanju potrditvenih kod se ob uspešnem shranjevanju vrne `1`, ob zavrnitvi `0`, izjeme med zahtevkom pa se neposredno sprožijo. Ob neuspehu se vnosi ohranijo. Med shranjevanjem so ponovne oddaje prepovedane. Po vrnitvi ali zaprtju pojavnega okna se že oddana dejanja nadaljujejo; po uspehu se zunanji sistem še vedno obvesti o osvežitvi.

- `rename(uid, name)` shrani uporabniško ime brez začetnih in končnih presledkov; to ustreza prikazanemu imenu v seznamu računov.
- `upload(uid, file)` sprejme obrezano datoteko PNG velikosti 512 × 512. Ob uspehu vrne naslov profilne slike, ki ga je mogoče prikazati, ob neuspehu pa prazno besedilo. Za prilagoditev prikaza profilne slike lahko uporabite `avatarField(upload, renderAvatar)`; `renderAvatar(dom, url)` vrne funkcijo za razpogon. Naslov profilne slike mora biti dostopen platnu. Če prikazana vrednost predstavlja oznako vira, lahko predate še tretji parameter `source(value, container)`, ki vrne naslov slike, dostopen za branje.
- Četrti parameter `avatarField(upload, renderAvatar, source, min_size)` določa najmanjšo dolžino roba izvirne slike, ki se lahko obreže. Privzeto se pri prikazu v 2-kratni velikosti ohrani 256 slikovnih pik. Če uporabljate privzeti prikaz, lahko funkcijo napišete kot `avatarField(upload, undefined, undefined, 320)`. Shranjevanje ni mogoče, če dekodiranje slike ne uspe ali njene mere niso zadostne.
- `changePassword(uid, current, next)` spremeni geslo. Pri prvi nastavitvi gesla je `current` prazno besedilo. Vmesnik dvakrat preveri novo geslo, strežnik pa preveri tako trenutno kot novo geslo.

## Več e-poštnih naslovov in telefonskih številk

Obe vrsti kontaktov uporabljata isti sklop dejanj. Ob prvem kliku na svinčnik se kontakt neposredno doda. Če že obstajajo zapisi, vas klik na svinčnik preusmeri na seznam za upravljanje, kjer lahko z gumbom za dodajanje na dnu dodate nove zapise. Vsak zapis je mogoče urejati. Z menija drugih zapisov lahko določite glavni kontakt ali potrdite njegovo odstranitev. Če želite odstraniti glavni kontakt, morate najprej za glavni določiti drug zapis.

- `send(uid, value, signal)` pošlje potrditveno kodo na nov e-poštni naslov ali telefonsko številko in vrne število sekund čakanja pred ponovnim pošiljanjem. Ob neuspehu pošiljanja se sproži izjema. Ob prekinitvi urejanja se pošiljanje ustavi. Telefonske številke vključujejo mednarodno oznako, na primer `+8613900000000`.
- `save(uid, previous, value, code)` preveri ter doda ali nadomesti kontakt. Pri dodajanju je `previous` prazno besedilo, prvi zapis pa samodejno postane glavni. Pri nadomeščanju se ohrani prejšnje glavno stanje.
- `primary(uid, value)` določi navedeno vrednost kot edino glavno vrednost te vrste. Prejšnja glavna vrednost se ohrani kot običajen zapis.
- `remove(uid, value)` odstrani ne glavni zapise.

## Razširitve

`settings.push(customField)` doda poljubno komponento. `customField(dom, uid, profile, onSaved, open)` prejme priklopno vozlišče, ID uporabnika, trenutne podatke, povratni klic za osvežitev in funkcijo za odpiranje podstrani. Komponenta lahko združuje [EditRow](https://webc.site/zh/ui/EditRow); po uspešnem shranjevanju pokliče `onSaved?.()` in vrne funkcijo za razpogon, ki sprosti njene poslušalce in vire.

Z `open(view)` preidete na podstran. `view(body, setTitle, back)` priklopi vsebino v `body`, s `setTitle(text)` posodobi naslov in vrne funkcijo za razpogon. `back()` se pokliče ob uspešnem shranjevanju ali preklicu. Za večstopenjske strani lahko z `open(view, previous)` določite, kako naj se prejšnja stran ponovno ustvari; če ga izpustite, se vrnete na začetno stran z nastavitvami.
