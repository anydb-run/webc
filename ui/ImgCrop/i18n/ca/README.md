# Selecciona l'àrea de retall sobre la imatge original

Fes clic a la miniatura superior per provar cinc proporcions diferents de retall sobre la imatge original. En canviar d'exemple, el marc torna al centre de la imatge. La icona de càrrega inferior permet seleccionar imatges locals.

La imatge original omple proporcionalment l'amplada de l'àrea de retall. Si l'alçada de la imatge supera el 40% de l'alçada de la finestra, es pot desplaçar per veure-la; en mòbil, es pot lliscar cap amunt o cap avall des de fora del marc. Els botons de previsualització i càrrega es mantenen sempre sota l'àrea de retall.

Arrossega el marc per ajustar-ne la posició, o qualsevol cantonada per canviar-ne la mida amb dos dits. Fes clic fora del marc per moure'l fins a aquest punt. A sota es previsualitza en temps real l'avatar circular; en exportar-lo, es conserven les quatre cantonades del quadrat.

## Mida mínima de retall

El quart paràmetre de `ImgCrop(dom, url, onReady?, min_size?)` indica la longitud mínima dels costats del marc de retall sobre la imatge original, expressada en píxels i com a nombre enter positiu. Per defecte, es calcula a partir d'un avatar de 128 px mostrat en una pantalla de doble resolució, de manera que la longitud mínima és de 256 píxels. Es fa servir el mateix criteri en tots els dispositius, i el valor proporcionat s'aplica directament.

Per exemple, `ImgCrop(dom, url, undefined, 320)` exigeix que el marc tingui almenys 320 × 320 píxels. Si algun costat de la imatge original és inferior a 320 píxels, la interfície sol·licita que es torni a seleccionar una imatge. Per garantir que la imatge exportada de 512 × 512 no ampliï la imatge original, proporciona `512`.

## Desa la imatge

El botó de desatament es troba al formulari exterior. Quan l'usuari hi fa clic, el cridador obté el resultat del retall mitjançant `file()`.

Després de centrar l'atenció en la imatge original, utilitza les tecles de direcció per moure el marc; mantén premuda la tecla Maj per ajustar-lo píxel a píxel. Utilitza la tecla més per ampliar el marc i la tecla menys per reduir-lo.

```js
const { stage, canvas, file, unmount } = ImgCrop(dom, url, (ready) => {
  save.disabled = !ready
})

const submit = async () => {
  const image = await file()
  if (image) return upload(image)
}
```

- `url` pot ser l'adreça de l'avatar actual o l'adreça temporal d'un fitxer local. Les imatges de dominis externs requereixen que el servei d'imatges permeti a la pàgina actual llegir-les mitjançant CORS. Fes clic a la icona de càrrega situada a la dreta de la previsualització per tornar a seleccionar una imatge en format JPG, PNG o WebP.
- `onReady(ready)` és opcional. Proporciona `false` quan comenci la càrrega o el canvi d'imatge. Mentre la imatge es descodifica, es mostra [Load](https://webc.site/zh/ui/Load); només es proporciona `true` quan les dimensions són vàlides i la previsualització s'ha dibuixat completament.
- `stage` mostra la imatge original i el marc de retall, i rep el focus del teclat. `canvas` mostra la previsualització del retall.
- `file()` retorna de manera asincrònica un fitxer PNG de 512 × 512. Si la imatge encara no està preparada, retorna `null`. El component només s'encarrega del retall; el cridador gestiona la càrrega.
- `unmount()` elimina el component i allibera les adreces temporals generades internament en canviar d'imatge. L'adreça temporal proporcionada ha d'alliberar-se pel cridador després de la desinstal·lació.
