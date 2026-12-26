# Odaberite područje za izrezivanje na izvornoj slici

Kliknite sličicu iznad kako biste isprobali izrezivanje izvorne slike u pet različitih omjera. Pri promjeni primjera okvir se vraća u središte slike. Ikonom za učitavanje dolje možete odabrati lokalnu sliku.

Izvorna slika proporcionalno popunjava širinu područja za izrezivanje. Ako visina slike prelazi 40 % visine vidljivog područja, možete je pregledavati pomicanjem, a na mobitelu klizanjem prema gore ili dolje izvan okvira. Gumbi za pregled i učitavanje uvijek se nalaze ispod područja za izrezivanje.

Povlačenjem okvira prilagodite njegov položaj, a povlačenjem bilo kojeg kuta ili dvama prstima prilagodite mu veličinu. Klikom izvan okvira premjestit ćete ga na to mjesto. Dolje se u stvarnom vremenu prikazuje pregled okruglog avatara, a pri izvozu zadržavaju se sva četiri kuta kvadrata.

## Minimalne dimenzije izrezivanja

Četvrti parametar funkcije `ImgCrop(dom, url, onReady?, min_size?)` označava najmanju duljinu stranice okvira za izrezivanje na izvornoj slici, izraženu u pikselima; prenosi se kao pozitivan cijeli broj. Zadano se izračunava prema prikazu avatara od 128 px na zaslonu s dvostrukom gustoćom piksela, pa je najmanja duljina stranice 256 piksela. Na različitim uređajima primjenjuje se isti standard, a prenesena vrijednost izravno stupi na snagu.

Primjerice, `ImgCrop(dom, url, undefined, 320)` zahtijeva da okvir bude barem 320 × 320 piksela. Ako bilo koja stranica izvorne slike ima manje od 320 piksela, sučelje zatražit će ponovni odabir slike. Ako želite osigurati da se izvezena slika od 512 × 512 ne povećava u odnosu na izvornu, prenesite `512`.

## Spremanje slike

Gumb za spremanje nalazi se u vanjskom obrascu. Kada korisnik klikne Spremi, pozivni kod putem `file()` dohvaća rezultat izrezivanja.

Nakon usredotočivanja na izvornu sliku okvirom upravljate tipkama sa strelicama, a uz pritisnutu tipku Shift precizno ga pomičete po jedan piksel. Tipkom plus povećavate, a tipkom minus smanjujete okvir.

```js
const { stage, canvas, file, unmount } = ImgCrop(dom, url, (ready) => {
  save.disabled = !ready
})

const submit = async () => {
  const image = await file()
  if (image) return upload(image)
}
```

- Parametar `url` može biti adresa trenutačnog avatara ili privremena adresa lokalne datoteke. Za slike s drugog domena potrebno je da servis za slike dopušta trenutačnoj stranici da ih pročita putem CORS-a. Klikom na ikonu za učitavanje desno od pregleda možete ponovno odabrati sliku u formatu JPG, PNG ili WebP.
- Parametar `onReady(ready)` je opcionalan. Pri početku učitavanja ili promjene slike prenosi se `false`. Tijekom dekodiranja slike prikazuje se [Load](https://webc.site/zh/ui/Load), a `true` se prenosi tek nakon što dimenzije zadovolje zahtjeve i pregled bude izrisan.
- `stage` prikazuje izvornu sliku i okvir te prima fokus tipkovnice. `canvas` prikazuje pregled izrezane slike.
- `file()` asinkrono vraća PNG datoteku dimenzija 512 × 512. Ako slika još nije spremna, vraća se `null`. Komponenta je odgovorna samo za izrezivanje, dok je učitavanje prepušteno pozivnom kodu.
- `unmount()` uklanja komponentu i oslobađa privremene adrese nastale pri promjeni slike. Privremene adrese koje su prenesene pozivni kod oslobađa nakon uklanjanja komponente.
