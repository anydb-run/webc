# Captcha de vol de nebulosa

Mireu la llegenda dinàmica en taronja de la targeta de fons blanc, arrossegueu l'avió de la part inferior per apuntar al plat volador amb el mateix patró i manteniu premut per disparar. En mantenir el focus sobre el mateix plat volador durant 300 ms, es resta una quadrícula. En soltar, apartar el punter o canviar de targeta, la part de la barra de vida que no s'ha arribat a restar es recupera. En la segona resta de vida, el plat volador intercanvia la posició amb un dels altres quatre plat voladors, triat a l'atzar. Seguiu el contorn il·luminat per reapuntar al patró original; en restar les quatre quadrícules, el plat volador serà destruit. Cada torn dura 25 segons. La barra de compta enrere canvia del verd al groc, i els darrers 5 segons passa al vermell i parpelleja lleugerament. Si es destrueix la targeta equivocada, si la verificació no s'aprova o si s'ha superat el temps límit, la targeta de fons blanc mostra «No s'ha aprovat la verificació». Cal fer clic a «Premeu aquí per jugar una altra vegada» per obtenir un nou problema.

- A la pantalla tàctil, es pot apuntar i disparar simultàniament amb dos dits. A l'escriptori, arrossegueu l'avió amb el ratolí i manteniu premuda la tecla F o el botó de disparament per disparar.
- Si l'obtenció del problema, el decodificat de la llegenda o l'espera de l'enviament supera els 8 s, s'interromp l'operació actual; cal fer clic a «Torna a intentar-ho» per obtenir un nou problema. Les operacions ja enviades no es reenvien automàticament.
- En perdre el focus, s'atura la mostra i el dibuix. En esperar l'activació de la finestra, es mostra el botó d'inici; en tornar a guanyar el focus, la sessió continua automàticament. La compta enrere continua; si s'ha superat el temps límit, en tornar a la pàgina es resta a la pàgina de reintent.
- La fletxa taronja apunta a la llegenda SVG en dues dimensions. El patró de partícules tridimensionals dins del plat volador comença des d'un angle aleatori i rota un voltant sencer al voltant de l'eix vertical, mostrant-se en cicle. El joc es representa mitjançant [Captcha3d](../Captcha3d); en canviar d'idioma, es manté el problema actual, la posició de l'apuntador i el progrés.

## Integració

```js
const [mount, open] = init(load, submit)
const unmount = mount(dom, onDone)
const passed = await open(signal)
```

- `load(signal)` retorna `[id, hint, field]`. El número de pregunta té 16 octets, la llegenda és un Blob SVG i les dades del joc són una Uint8Array.
- `submit(id, commands, trace, signal)` retorna `[PASS]` o `[RETRY]`. La resposta d'error no inclou un nou problema. Les excepcions de xarxa es lencen directament.
- `commands`: un byte cada 50 ms. La trajectòria és `[tipus d'entrada, durada en ms, punts de mostra]`; cada punt inclou els mil·lisegons transcorreguts des de l'enviament, les coordenades horitzontal i vertical relatives al llenç i el marcador de punt d'aturada. Només es registra el punter de tota la pàgina durant l'activitat d'aquesta pregunta, amb un màxim de 63 punts. Si no es rep cap esdeveniment de moviment, la llista de punts queda buida.
- Crident `unmount()` per netejar els observadors, les animacions, la URL de la llegenda i les peticions pendent. Tancar el diàleg retorna `false`; en aprovar la verificació, retorna `true`.

La demostració local crida Wasm dins d'un Worker, ideal per experimentar amb les operacions. Per a la verificació al servidor, utilitzeu [Captcha.api](../Captcha.api).
