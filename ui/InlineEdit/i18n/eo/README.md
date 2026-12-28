# Redakti unu-linian tekston surloke

Taŭga por mallongaj tekstoj kiel uzantonomoj kaj kromnomoj. Klaku la krajolon aŭ duoble klaku la nunan valoron; la eniga kampo anstataŭos la montritan linion kaj elektos la originalan tekston. Premu Enigan aŭ klaku la ĝustsignon por konservi; premu Esc aŭ klaku la krucon por nuligi. Forigo de fokuso konservos la skizon.

```js
const [init, start, unmount] = InlineEdit(dom, 'Mira', rename, onSaved, 'nickname')
init('Uzantonomo', 'Ĉi tiu uzantonomo jam estas okupita')
```

- `rename(value)` ricevas tekston sen ĉefaj kaj finaj spacoj. Post sukcesa konservado ĝi returnas `1`; pro rifuzo ĝi returnas `0`; ĉe reta eraro ĝi rekte ĵetas eraron. Subtenas asincronan revenon.
- Malplena enhavo ne povas esti sendita. Se la enhavo ne ŝanĝiĝis, la kampo tuj fermiĝas. Ĉe malsukcesa konservado la enigaĵo restas; post korekto oni povas provi denove. La opcia `onSaved(value)` estas vokata nur kiam la ŝanĝo efektive sukcesas.
- La lasta parametro estas la `autocomplete` de la natura eniga kampo, defaŭlte `off`.
- `init(title, invalid?)` ĝisdatigas la etikedon kaj la mesaĝon pri rifuzo. Ĝi povas esti denove vokata dum lingva ŝanĝo; la nuna enigaĵo restas senŝanĝa.
- Ekstera butono povas voki `start()` por komenci redaktadon. Antaŭ forlaso de la paĝo, voku `unmount()`.

Kiam pluraj enigkampoj estas sendataj kune, oni povas uzi `editForm` de [EditRow](https://webc.site/zh/ui/EditRow) por montri la formularon sur aparta paĝo.
