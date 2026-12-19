# Kies die bysnysgebied op die oorspronklike beeld

Klik op die voorskou hierbo om met vyf verskillende verhoudings die oorspronklike beeld te probeer bysnyp. Wanneer u na 'n ander voorbeeld oorskakel, keer die keusekader na die middel van die beeld terug. Gebruik die oplaai-ikoon hieronder om 'n plaaslike beeld te kies.

Die oorspronklike beeld vul die breedte van die bysnysgebied volgens sy verhouding. Wanneer die beeld se hoogte meer as 40% van die sigbare gebied se hoogte is, kan u deur dit blaai; op 'n selfoon kan u bo en onder die keusekader vee. Die voorskou- en oplaai-knoppies bly altyd onder die bysnysgebied.

Sleep die keusekader om die posisie aan te pas, of sleep enige hoek of gebruik twee vingers om die grootte aan te pas. Klik buite die kader om dit na daardie plek te verskuif. Hieronder word die ronde profielfoto in reële tyd voorskou; tydens uitvoer word al vier hoeke van die vierkant behou.

## Minimum bysnygrootte

Die vierde parameter van `ImgCrop(dom, url, onReady?, min_size?)` is die minimum sydlengte van die bysnykader op die oorspronklike beeld, in piksels, en moet 'n positiewe heelgetal wees. Die verstek is bereken op grond van 'n 128px-profielfoto wat op 'n tweevoudige skerm vertoon word, met 'n minimum sydlengte van 256 piksels. Dieselfde standaard word op verskillende toestelle gebruik, en die oorgedraagde waarde tree direk in werking.

Byvoorbeeld, `ImgCrop(dom, url, undefined, 320)` vereis dat die keusekader minstens 320 × 320 piksels is. Indien enige sy van die oorspronklike beeld korter as 320 piksels is, sal die koppelvlak vra dat 'n nuwe beeld gekies word. Om te verseker dat die uitgevoer 512 × 512-beeld nie die oorspronklike beeld vergroot nie, moet `512` oorgedra word.

## Stoor die beeld

Die stoor-knoppie is in die buitenste vorm geplaas. Wanneer die gebruiker op Stoor klik, kan die aanroeper die bysnygresultaat met `file()` ophaal.

Nadat die oorspronklike beeld gefokus is, kan u die keusekader met die pyletoets beweeg. Hou Shift ingedruk om piksel vir piksel fyn aan te pas. Gebruik die plusteken om die keusekader te vergroot en die minteken om dit te verklein.

```js
const { stage, canvas, file, unmount } = ImgCrop(dom, url, (ready) => {
  save.disabled = !ready
})

const submit = async () => {
  const image = await file()
  if (image) return upload(image)
}
```

- `url` kan die huidige profielfoto-adres of 'n tydelike adres van 'n plaaslike lêer wees. Beelde oor domeine heen vereis dat die beelddiens die huidige bladsy toelaat om dit via CORS te lees. Klik op die oplaai-ikoon regs van die voorskou om 'n nuwe JPG-, PNG- of WebP-beeld te kies.
- `onReady(ready)` is opsioneel. Oordra `false` wanneer die laai begin of 'n nuwe beeld gekies word. Terwyl die beeld ontsluit word, word [Load](https://webc.site/zh/ui/Load) vertoon. Eers wanneer die afmetings aan die vereistes voldoen en die voorskou geteken is, word `true` oorgedra.
- `stage` vertoon die oorspronklike beeld en die keusekader, en ontvang die sleutelbordfokus. `canvas` vertoon die bysnygvoorskou.
- `file()` gee asinkronies 'n 512 × 512-PNG-lêer terug. Indien die beeld nog nie gereed is nie, word `null` teruggegee. Die komponent is slegs verantwoordelik vir die bysnyp; die aanroeper hanteer die oplaai.
- `unmount()` verwyder die komponent en vry die tydelike adresse wat deur interne beeldwisselings geskep is. Die tydelike adresse wat oorgedra is, moet deur die aanroeper ná die ontkoppeling vrygestel word.
