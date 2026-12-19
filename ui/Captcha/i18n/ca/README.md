# Captcha de selecció amb traçats de llum

Seguint l'ordre indicada a dalt, feu clic successivament a les tres figures entre les nebuloses en moviment. Feu clic al número ja marcat per desfer aquest clic i els posteriors; feu clic al botó d'actualització per canviar de pregunta.

Executeu `webc add Captcha` per instal·lar el component i proveïu les preguntes i els resultats de verificació mitjançant callbacks. Quan utilitzeu el backend [hix](https://crates.io/crates/hix), executeu directament `webc add Captcha.hix`. Vegeu [Integració del Captcha](https://webc.site/zh/ui/Captcha.hix).

## Integració predeterminada

Després d'inicialitzar les sol·licituds de tot el lloc mitjançant [api](https://webc.site/zh/ui/api), `Captcha.hix/default.js` obtindrà automàticament una pregunta, obrirà [Box](https://webc.site/zh/ui/Box) i tornarà a intentar la sol·licitud original amb la resposta. La pàgina ja no necessita crear finestres emergents ni registrar funcions d'enviament.

## Integració independent

L'obtenció de la pregunta i l'enviament són operacions obligatòries; cada verificació s'inicialitza de manera independent.

```js
import { init } from './ui/Captcha/_.js'

const [mount, open] = init(load, submit),
  passed = await open()
```

## Valors retornats per l'obtenció i la verificació

Ambdós callbacks poden retornar directament una matriu o retornar-la asincrònicament. Les constants s'importen des de `./ui/Captcha/_.js`.

- `load(signal)` retorna una pregunta `[seed, round_li, width, height]`. `seed` és l'identificador de la pregunta que es torna a transmetre tal qual en l'enviament; l'amplada i l'alçada fan servir els píxels de la imatge original.
- Cada ronda de `round_li` conté `[kind, hint_li, image]`. El `kind` de la figura seleccionada és `KIND_ICON` (número 1). `hint_li` conté els Blob SVG ordenats segons l'ordre dels clics; el nombre de clics és `hint_li.length`. `image` és el Blob WebP de l'animació.
- `submit(seed, click_li, signal)` rep les coordenades de la imatge original fusionades per ronda `[[x, y], ...]`. Si és correcte, retorna `[PASS]`. Si és incorrecta, en retornar `[RETRY]` el component torna a cridar `load`; en retornar `[RETRY, next]` mostra directament la pregunta següent. `next` té el mateix format de retorn que `load`.
- Si es produeix una excepció a la sol·licitud, es llança un error; el component, si encara està muntat, espera 3 segons abans d'obtenir una nova pregunta. Tots dos callbacks reben un `AbortSignal` i interrompen la sol·licitud en curs quan es desmuntan.

## Muntatge i finestres emergents

- `mount(dom, onDone?, challenge?)` retorna una funció de desmuntatge. Un cop superat, crida `onDone()`.
- `open(signal?, challenge?, dom?)` obre la finestra emergent vinculada; un cop superat, retorna `true`; si es tanca o s'interrump, retorna `false`. Es poden transmetre una pregunta existent i un contenidor de finestra emergent específic.
- Per a l'integració incrustada, feu servir `const unmount = mount(dom, onDone)` i, en abandonar la pàgina, crida `unmount()`.
- Si només cal una integració incrustada, també es pot utilitzar l'exportació predeterminada `Captcha(dom, load, submit, onDone?, challenge?)`, passant les funcions d'obtenció i enviament segons la seva posició.
- Transmetre un `challenge` ja desxifrat permet ometre la primera obtenció de pregunta.

## Demostració local

La demostració carrega fitxers estàtics des del directori `/captcha/` del lloc i executa dins d'un Web Worker el codi Rust compartit amb el servidor. El disseny, el dibuix de les partícules, la codificació WebP de l'animació i la verificació dels clics es fan íntegrament al navegador, sense necessitat d'integrar cap interfície de negoci.

L'integració incrustada i la finestra emergent conserven cadascuna la seva pregunta actual. Actualitzar-la substitueix la pregunta antiga; una resposta incorrecta o l'expiració generen una de nova. Tançar la finestra emergent o desmuntar el component interromp el Worker corresponent.

Per actualitzar la demostració, executeu `./wasm.sh` i `bun tests/wasm.js` al directori `captcha_verify` i copieu `captcha_verify.js` i `captcha_verify_bg.wasm` de `npm/` al directori `public/captcha/` del lloc.

En una integració real, el servidor genera les preguntes i les respostes de verificació, i el navegador reprodueix directament l'animació rebuda. El component només converteix les coordenades de la imatge original segons l'àrea de la figura; l'escalat o el canvi de línia no inclouen la barra d'indicació en la posició del clic.
