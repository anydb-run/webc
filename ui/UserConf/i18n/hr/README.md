# Po potrebi kombinirajte postavke računa

Koristite `init(load)` za izradu stranice s postavkama te `push` poljima u redoslijedu prikaza. Svaka instanca konfigurira se zasebno, a polja koja nisu dodana neće se prikazati. Minimalna konfiguracija zahtijeva samo jedno polje.

```js
const settings = init(load).push(nameField(rename))
```

Prilikom otvaranja stranice s postavkama najprije se prikazuje `Load`, a nakon što podaci budu spremni prikazuje se pregled. Izbornik i dijaloški okvir za potvrdu brisanja učitavaju se tek pri otvaranju popisa kontakata, a tijekom učitavanja prikazuje se `Load`. Komponente za unos broja mobitela, kod za provjeru, lozinka ili izrezivanje slike učitavaju

Prekidač „Postojeća slika profila" u demo služi za usporedbu dva ulaza: učitavanja i izrezivanja. Nakon isključivanja pa uključivanja vraća se prethodno spremljena slika profila. Prekidač utječe samo na demo; pri integraciji stanje prikaza određuje adresa slike profila u podacima.

## Kombinirano polje

`push(...field_li)` vraća istu funkciju za montiranje, podržavajući pozive u lancu. Polja dodana dok je stranica otvorena zadržavaju već upisane podatke i odabrojavanje vremena za kod za provjeru.

```js
const settings = init(load)
  .push(avatarField(upload), nameField(rename))
  .push(emailField(sendEmail, saveEmail, primaryEmail, removeEmail))
  .push(phoneField(sendPhone, savePhone, primaryPhone, removePhone))
  .push(passwordField(changePassword))

const off = initAuth(accountLi, switchAccount, signout, signoutAll, forget, settings)
```

`initAuth` je `init` za [Auth](https://webc.site/zh/ui/Auth). Može se izravno pozvati i kao `const unmount = settings(dom, uid, onSaved, onBack)`. Ako se proslijedi `onBack`, početna stranica prikazuje gumb za povratak. Nakon uspješnog spremanja poziva se opcionalni `onSaved` radi obavještenja vanjskog pozivatelja o osvježavanju popisa računa. Napuštanjem stranice pozove se `unmount()`.

## Načini uređivanja

- Bez slike profila prikazuje se „Slika profila"; klikom na tekst ili olovku odmah se bira slika. Ako slika profila postoji, klik na sliku ili olovku otvara [ImgCrop](https://webc.site/zh/ui/ImgCrop) gdje se može ponovno izrezati ili zamijeniti slika. Slika profila osvježava se tek nakon spremanja.
- Ime korisnika uređuje se in place pomoću [InlineEdit](https://webc.site/zh/ui/InlineEdit). Ent sprema, Esc poništava.
- Lozinka i kontaktni podaci uređuju se na zasebnim stranicama. Povratkom se odbacuju nespremljene promjene. Početna stranica postavki prikazuje samo glavnu e-poštu i glavni broj telefona.

## Učitavanje podataka

`load(uid, signal)` vraća `[ime_korisnika, popis_e-pošta, popis_brojeva_telefona, adresa_slike_profila, je_lozinka_postavljena]`. Svaki kontakt je `[vrijednost, jesli_glavni]`. Svaki tip kontakta ima jedan glavni unos; prazan popis je `[]`, odsutna slika profila je prazan niz znakova. Ne vraćajte lozinku.

```js
const profile = [
  'Mira',
  [['mira@example.com', true], ['work@example.com', false]],
  [['+8613900000000', true]],
  '/avatar/mira.webp',
  true
]
```

`uid` je ID korisnika iz retka za koji se otvore postavke; može se razlikovati od ID-a trenutnog računa. Poslužitelj provjerava status prijave i dopuštenja prema tom ID-u. Neuspjelo učitavanje može se ponoviti; napuštanjem stranice postavki učitavanje se prekinje, a kasno stigla rezultata se ignoriraju.

## Spremanje podataka

Povratne funkcije mogu izravno vratiti rezultat ili Promise. Osim za učitavanje i slanje koda za provjeru, uspješno spremanje vraća `1`, odbijanje `0`, a iznimka zahtjeva se izravno baca. Kod neuspjeha upisani podaci se zadržavaju. Dopuna slanja tijekom spremanja je onemogućena. Povratkom ili zatvaranjem prozora podnesene operacije i dalje se izvršavaju; nakon uspješnosti i dalje se obavješuje vanjski pozivatelj o osvježavanju.

- `rename(uid, name)` sprema ime korisnika s uklonjenim početnim i završnim prazninama, koje odgovara imenu za prikaz u popisu računa.
- `upload(uid, file)` prima PNG datoteku 512 × 512 nakon izrezivanja. Uspon vraća prikazivu adresu slike profila; neuspjeh vraća prazan niz znakova. `avatarField(upload, renderAvatar)` omogućuje prilagodbu prikaza slike profila; `renderAvatar(dom, url)` vraća funkciju za odmontiranje. Adresa slike profila mora biti čitljiva za platno. Ako prikazana vrijednost označava identifikator izvora, može se proslijediti i treći parametar `source(value, container)` koji vraća čitljivu adresu slike.
- Četvrti parametar `avatarField(upload, renderAvatar, source, min_size)` određuje najmanju duljinu stranice za izrezivanje na izvornoj slici. Zadano zadržava 256 piksela za prikaz u 2× umnošku. Kod zadane prikazne funkcije može se zapisati kao `avatarField(upload, undefined, undefined, 320)`. Spremanje nije moguće ako dekodiranje slike nije uspjelo ili je dimenzija nedovoljna.
- `changePassword(uid, current, next)` mijenja lozinku. Pri prvom postavljanju lozinke `current` je prazan niz znakova. Sučelje provjerava podudarnost dvaju unosa nove lozinke; poslužitelj provjerava trenutnu i novu lozinku.

## Više e-pošta i brojeva telefona

Obe vrste kontakata dijele isti skup operacija. Prvi klik na olovku izravno dodaje unos. Ako već postoje zapisi, klik na olovku otvara popis za upravljanje; gumb s plusom na dnu dodaje nove zapise. Svaki se unos može urediti. U izborniku ostalih stavki može se postaviti kao glavno ili potvrditi uklanjanje. Za uklanjanje glavne stavke prvo drugu postavite kao glavnu.

- `send(uid, value, signal)` šalje kod za provjeru na novu e-poštu ili broj telefona i vraća broj sekundi čekanja do ponovnog slanja. Neuspjelo slanje baca iznimku. Poništavanjem uređivanja slanje se prekinje. Brojevi telefona sadrže međunarodni kod države, npr. `+8613900000000`.
- `save(uid, previous, value, code)` provjerava te dodaje ili zamjenjuje kontakt. Kod dodavanja `previous` je prazan niz znakova, a prvi se unos automatski postavlja kao glavni. Zamjenom se zadržava prethodno glavno stanje.
- `primary(uid, value)` postavlja zadanu vrijednost kao jedini glavni unos tog tipa. Prethodni glavni unos ostaje kao običan unos.
- `remove(uid, value)` uklanja ne-glavni unos.

## Proširenje

`settings.push(customField)` dodaje prilagođenu komponentu. `customField(dom, uid, profile, onSaved, open)` prima čvor za montiranje, ID korisnika, trenutne podatke, povratnu funkciju za osvježenje i funkciju za otvaranje podstranice. Komponenta može kombinirati [EditRow](https://webc.site/zh/ui/EditRow); nakon uspješnog spremanja poziva `onSaved?.()`, a vraća funkciju za odmontiranje radi oslobađanja vlastitih poslužitelja i resursa.

Pozivom `open(view)` ulazi se u podstranicu. `view(body, setTitle, back)` montira sadržaj u `body`, pozivom `setTitle(text)` osvježava naslov, a vraća funkciju za odmontiranje. Nakon uspješnog spremanja ili poništavanja poziva se `back()`. Za višeslojne stranice `open(view, previous)` odreduje kako se prethodna stranica ponovno izgradi; ako se izostavi, vraća se na početnu stranicu postavki.
