# Lahka virtualna prekrivna posoda za drsne vrstice

Skrij izvorne drsne vrstice in nariši plavajoče drsnike na obeh, vodoravni in navpični osi.

## Ključne točke pri integraciji

Najprej gostiteljskemu elementu zagotovite višino ali širino, ki omogoča drsenje, nato pa podvsebino pritrdite na vrnjeni `inner`. Po asinhronem vstavljanju ali odstranjevanju vsebine oziroma po spremembi iz skritega v vidno stanje pokličite `sync()`, da posodobite drsnike. Pri razmontiranju najprej počistite podvsebino, nato pa pokličite `unmount()`.

## Primer uporabe

```js
const [inner, sync, unmount] = Scroll(container, 'v')
$add(inner, $div('Content'))
sync()
```

## Parametri in vračane vrednosti

- `dom`: zunanji gostiteljski vozel z določeno višino ali širino
- `axis`：smer pomika, `'v'` (navpično) ali `'h'` (vodoravno)
- `cls` je ime dodatnega razreda sloga. Za navpične sezname s spremenljivo višino, na primer spustne izbirne sezname, uporabite `Scroll(container, 'v', 'Fit')` in na korenskem vozlišču drsnega komponenta `.Scroll.V.Fit` nastavite `max-height`. Ko je vsebine malo, se višina skrči glede na vsebino; ko vsebina preseže zgornjo mejo, se prostor za drsnik samodejno rezervira.
- Vrne `[inner, sync, unmount]`: vsebnik vsebine, funkcija za preračun velikosti in funkcija za uničenje
- Če morate spremljati drsenje, določiti položaj ali ponastaviti pogled, s poimenovanim izvozom `scrollView(inner)` pridobite dejansko drsno vozlišče.
