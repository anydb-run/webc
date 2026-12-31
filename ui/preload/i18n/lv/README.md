# preload moduļa priekšielāde

`preload(loader)` atgriež `[load, peek]`. Ielāde sākas tikai pēc pirmās `load()` izsaukšanas; vienlaicīgi izsaukumi vienam un tam pašam moduļim koplieto vienu Promise. Neveiksmes gadījumā nākamajā izsaukumā ielāde tiek atsākta. `peek()` sinhroni atgriež jau ielādēto moduli; ja ielāde vēl nav pabeigta, atgriež `undefined`.

`onIntent(button, load)` veic priekšielādi rādītāja ienākšanas, nospiediena vai tastatūras fokusa gadījumā un atgriež klausīšanās atcelšanas funkciju. Ieteicams veikt priekšielādi tikai moduļim, bet biznesa datus pieprasīt pēc lietotāja noklikšķināšanas, izmantojot `lazyView` vai `lazyDialog`, lai parādītu gaidīšanas un atkārtota mēģinājuma stāvokli.

## Parametri un eksporti

- `loadCached(loader)` atgriež ielādes funkciju. Pirmajā izsaukumā un vienlaikus veiktos izsaukumos tiek izmantots viens un tas pats Promise; pēc sekmīgas ielādes tiek sinhroni atgriezta kešatmiņā saglabātā vērtība, bet neveiksmes gadījumā var mēģināt vēlreiz. Piemērots scenārijiem, kuros nepieciešams sinhroni pievienot jau ielādētu komponentu.
- `loadOnce(loader)` atgriež tikai ielādes funkciju; tā ir piemērota pogām un uznirstošajiem logiem, kuriem nav nepieciešams sinhroni nolasīt rezultātu. Vienlaicīgi izsaukumi koplieto vienu un to pašu Promise; neveiksmes gadījumā mēģinājumu var atkārtot.
- `preload(loader)`: `loader()` atgriež Promise vai gaidāmu moduļa importēšanas rezultātu. `load()` atgriež kopīgo ielādes Promise; ja ielāde neizdodas, kešatmiņa tiek notīrīta, lai nākamajā mēģinājumā varētu sākt no jauna, savukārt `peek()` atgriež pabeigto moduli.
- `onIntent(el, load)`: klausās `el` notikumus `pointerenter`, `pointerdown` un `focus` un izsauc `load()`, atgriežot klausīšanās atcelšanas funkciju. Notikuma izraisīšanas laikā ielādes kļūdas tiek ignorētas; veicot pilnvērtīgo ielādi, `load()` var izsaukt vēlreiz un apstrādāt kļūdas.
