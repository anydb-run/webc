# Moduul preload: eellaehtimine

`preload(loader)` tagastab `[load, peek]`. Laadimine algab alles esimesel `load()` kutsel; sama moduuli korraga tehtud kutsed jagavad ühist Promise'i. Ebaõnnestumise korral laaditakse järgmisel kutsel moduul uuesti. `peek()` tagastab sünkroonselt juba laaditud moduuli; kui laadimine pole veel lõppenud, tagastatakse `undefined`.

`onIntent(button, load)` eellaehtib moduuli, kui kursor siseneb elemendile, nuppu vajutatakse või element saab klaviatuurilt fookuse, ning tagastab kuulaja eemaldamise funktsiooni. Soovitatav on eellaehtida ainult moduul ja oodata kasutaja klõpsu enne ärideatade pärimist; ootust ja taaskatset kuvatakse `lazyView` või `lazyDialog` abil.

## Parameetrid ja väljastused

- `loadOnce(loader)` tagastab ainult laadimisfunktsiooni ning sobib nuppudele ja hüpikakendele, mille puhul tulemuse sünkroonset lugemist pole vaja. Korraga tehtud kutsed jagavad ühist Promise'i; ebaõnnestumise korral võib uuesti proovida.
- `preload(loader)`: `loader()` tagastab Promise'i või ootamisväärse moduuli imporditulemuse. `load()` tagastab ühise laadimis-Promise'i; laadimise ebaõnnestumisel tühjendatakse vahemälu, et järgmine kord saaks uuesti proovida, ning `peek()` tagastab juba lõpuni laaditud moduuli.
- `onIntent(el, load)`: kuulab elemendi `el` sündmusi `pointerenter`, `pointerdown` ja `focus` ning kutsub neil `load()`-i; tagastab kuulaja eemaldamise funktsiooni. Sündmuse käivitamisel ignoreeritakse laadimisvead, kuid ametliku laadimise korral saab `load()`-i ikka uuesti kutsuda ja vigu töödelda.
