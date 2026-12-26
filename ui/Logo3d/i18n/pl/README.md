# Trójwymiarowe logo na stronie głównej

Obsługuje obrys konturu płaskiego, przekrój ukośny, płynne nanoszenie koloru na warstwę ceramiczną, wyciąganie siatki 3D oraz płynne nanoszenie koloru na główną powierzchnię, a także logo 3D z ukośnym wejściem, odbiciem po najechaniu i ponownym odtworzeniem po kliknięciu. Przełączanie między obrazem statycznym a canvasem za pomocą [Stage3d](../../../Stage3d/i18n/zh/README.md); rendering WebGPU oparty na [wgpu](../../../wgpu/i18n/zh/README.md). Gdy urządzenie jest niedostępne lub włączono ograniczenie efektów dynamicznych, wyświetlany jest wbudowany SVG.

Kontener musi jednocześnie deklarować `Stage3d` i `Logo3d`, przy czym płótno jest pierwszym elementem potomnym, a szerokość kontenera określa się w stylach. Zapisowy SVG jest przekazywany przez `import` w JS do [Stage3d](../../../Stage3d/i18n/zh/README.md) i montowany wyłącznie przy uproszczonych animacjach, niedostępności WebGPU lub wystąpieniu błędu.

```html
<div class="Stage3d Logo3d" aria-hidden="true"><canvas></canvas></div>
```

```js
import word_svg from '../Logo3d/res/wordmark.svg?raw'
import { WORD_THEME } from '../Logo3d/js/const.js'

const unmount = Logo3d(host)

// opcjonalnie: zsynchronizowane sterowanie trójwymiarowym logotypem
const unmountWithWord = Logo3d(host, Word3d(track, word_svg, WORD_THEME))
```

- `Logo3d(host, companion)`: `host` to pojemnik z płótnem, `companion` to opcjonalny komponent towarzyszący (np. [trójwymiarowy logotyp](../../../Word3d/i18n/zh/README.md)).
- Gdy logotyp jest przekazywany synchronicznie, tytuł główny i opis zaczynają się pisać jednocześnie, a obrysowa linia bazowa wydłuża się wraz z pismem. Warstwa bazowa wypełnia się w miejscu ukośnymi liniami, po czym unosi się niższy pośredni dystans oraz wyższy obrysowy szkielet górnej warstwy pozbawiony ukośnych linii, a następnie odbywa się przestawione w czasie wlewanie i opuszczenie do warstwy bazowej. Kliknięcie ikony ponawia odtwarzanie. Całkowity czas animacji tekstu reguluje się w `TITLE_DRAW` w [harmonogramie animacji](../../js/timing.js), bez zmiany prędkości wlatywania ikony.
- Zwraca idempotentną funkcję odinstalacji `unmount()`; po wywołaniu zaprzestaje cyklu, odłącza obsługę wskaźnika i zwalnia zasoby GPU.
