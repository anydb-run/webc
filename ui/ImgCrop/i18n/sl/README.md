# Izberite območje za obrezovanje na izvirni sliki

Kliknite sličico zgoraj in preizkusite obrezovanje izvirne slike v petih različnih razmerjih stranic. Ob preklopu med predlogami se okvir vrne v središče slike. Z ikono za nalaganje spodaj lahko izberete lokalno sliko.

Izvirna slika sorazmerno zapolni širino območja za obrezovanje. Če višina slike presega 40 % višine vidnega polja, jo lahko pregledujete s pomikanjem; na mobilnih napravah lahko zunaj okvirja potegnete prst navzgor ali navzdol. Gumba za predogled in nalaganje sta vedno pod območjem za obrezovanje.

Z drsenjem premikajte okvir, z drsenjem katerega koli kota ali z dvema prstoma pa spreminjajte njegovo velikost. S klikom zunaj okvirja ga premaknete na izbrano mesto. Spodaj se v realnem času predvaja okrogel avatar; pri izvozu se ohranijo vsi štirje vogali kvadrata.

## Najmanjša velikost obrezovanja

Četrti parameter funkcije `ImgCrop(dom, url, onReady?, min_size?)` določa najmanjšo dolžino stranice okvirja za obrezovanje na izvirni sliki, v slikovnih pikah; navesti treba je pozitivno celo število. Privzeto se izračuna glede na avatar velikosti 128 px, prikazan na zaslonu z dvakratno ločljivostjo, zato je najmanjša stranica 256 slikovnih pik. Enako merilo se uporablja na vseh napravah, vnesena vrednost pa velja neposredno.

Na primer `ImgCrop(dom, url, undefined, 320)` zahteva, da okvir meri vsaj 320 × 320 slikovnih pik. Če katera koli stranica izvirne slike ni dolga vsaj 320 slikovnih pik, bo vmesnik pozval k izbiri druge slike. Če želite zagotoviti, da izvožena slika velikosti 512 × 512 ne poveča izvirne slike, vnesite `512`.

## Shranjevanje slike

Gumb za shranjevanje je v zunanjem obrazcu. Ko uporabnik klikne gumb Shrani, klicatelj prek funkcije `file()` pridobi rezultat obrezovanja.

Ko izvirna slika dobi tipkovnični fokus, okvir premikate s puščičnimi tipkami; s pridržano tipko Shift ga natančno premikate po eno slikovno piko. S tipko za plus ga povečate, s tipko za minus pa zmanjšate.

```js
const { stage, canvas, file, unmount } = ImgCrop(dom, url, (ready) => {
  save.disabled = !ready
})

const submit = async () => {
  const image = await file()
  if (image) return upload(image)
}
```

- `url` je lahko naslov trenutnega avatarja ali začasni naslov lokalne datoteke. Za slike z drugega domena mora slikovna storitev omogočiti trenutni strani dostop prek CORS-a. Z klikom na ikono za nalaganje desno od predogleda znova izberete sliko v formatu JPG, PNG ali WebP.
- `onReady(ready)` je neobvezen parameter. Ob začetku nalaganja ali zamenjavi slike se preda `false`. Med dekodiranjem slike se prikaže [Load](https://webc.site/zh/ui/Load), `true` pa šele, ko so velikost preverjena in predogled izrisan.
- `stage` prikazuje izvirno sliko in okvir ter sprejema tipkovnični fokus. `canvas` prikazuje predogled obrezovanja.
- `file()` asinhrono vrne datoteko PNG velikosti 512 × 512. Če slika še ni pripravljena, vrne `null`. Komponenta skrbi samo za obrezovanje; za nalaganje je odgovoren klicatelj.
- `unmount()` odstrani komponento in sprosti začasne naslove, ustvarjene med notranjimi zamenjavami slik. Začasni naslov, ki je bil predan komponenti, mora klicatelj sprostiti po odstranitvi.
