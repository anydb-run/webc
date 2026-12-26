# Senŝvitaj nebrilvitraj kartoj kaj listoj

Duontravideblaj vitro-aspektaj ligilo-/agaj kartoj kaj adaptiĝa retrala listo; dum supermeto maldika sago aperas dekstre, kaj aktiva elstara stato estas subtenata.

## Ĉefaj punktoj de aliro

Voku `Card(dom)` por monti; kiam oni montras ordinaran ligilon per `init(item_li, index?)`, la retumilo mem respondecas pri la transiro. Kiam oni transdonas `onPick(item, index)`, klako unue ŝanĝas la elektitan elementon, poste transdonas la originalan elementon kaj ĝian indekson al la revenkampo, por ke la aplikaĵo traktu la navigadon. Per `setActive(-1)` oni forigas la emfazadon; antaŭ forlasi la paĝon, voku `unmount()`.

## Ekzemplo de uzo

```js
const [init, setActive, unmount] = Card(host, openCard)
init([['Kopii', 'Kopii per unu klako', '/Copy']], 0)
```

## Parametroj kaj eksportoj

- `Card(dom, onPick?)` redonas `[init, setActive, unmount]`. Ĉiu elemento estas `[name, brief, href?]`. Kiam oni omisas la indekson en `init`, la ankoraŭ valida elektita pozicio konserviĝas.
- Nomita eksporto `cardOne(dom, name, brief, href, onTap)`：montras unu karton kaj redonas `unmount()`
- `.Card > .Name` uzas horizontalan flekso-aranĝon kaj permesas liniotrompon, por facile montri statusajn etikedojn flanke de la titolo en unu vico
- `.Card.Draft`：meto-varianto, uzante streketitan ambrakoloran maldikan randon kaj helan varmetan vitran fonon, por en la evoluiga reĝimo distingi nepublikigitajn erojn
