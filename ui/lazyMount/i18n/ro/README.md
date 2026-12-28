# Încărcarea asincronă a modulelor și reîncercarea cu loader

Afișați imediat [Load](../Load/) la încărcare; în caz de eșec, afișați un buton de reîncercare. După dezinstalare, rezultatele întârziate vor fi ignorate.

## Puncte cheie pentru integrare

Parametrii obligatorii sunt gazda și `loader(signal)`. Încărcătorul returnează un modul, a cărui funcție implicită primește gazda și poate returna o funcție de dezinstalare. Odată ce încărcarea reușește sau este afișat butonul de reîncercare, se va executa funcția opțională `onReady()`. `errTextGet()` furnizează textul pentru reîncercare. După apelarea funcției de dezinstalare, modulele care sosesc târziu nu vor mai fi montate.

## Exemplu de utilizare

```js
import lazyMount from './ui/lazyMount/_.js'

const unmount = lazyMount(
  demo_box,
  () => import('./demo.js'),
  () => {},
  () => 'Încărcarea a eșuat, faceți clic pentru reîncercare'
)
```

## Parametri și valori returnate

- `host`: nodul container de montare
- `loader`: funcția de încărcare a modulului care returnează un Promise `() => import(...)`, care trebuie să exporte implicit `(dom) => unmount`
- `onReady`: callback opțional la finalizare (declanșat după montarea cu succes sau randarea butonului de reîncercare)
- `errTextGet`: funcție opțională pentru citirea textului de eroare `() => string`
- Returnează funcția de curățare `unmount()`, care anulează încărcările nefinalizate și dezinstalează sub-vizualizările deja montate

## Încărcarea simultană a modulelor și a datelor

`lazyView(host, load, render, failed?, onReady?, target?)` afișează starea de așteptare într-un container dedicat. Fiecare încercare transmite un nou `AbortSignal` către `load`. La succes, se apelează `render(result)`, care poate returna o funcție de curățare. Dacă este necesar un buton de reîncercare personalizat, transmiteți `failed(button, host)`. `target` specifică nodul care indică starea de ocupare.

Apelați `lazyDialog(card, load, render, failed?)` în callback-ul de randare al [Box](../Box/); fereastra pop-up va primi imediat focusul și va fi marcată cu `aria-busy`. Transmiteți funcția de curățare returnată ferestrei pop-up pentru a anula cererea la închidere.

```js
const close = Box((card) =>
  lazyDialog(
    card,
    (signal) => Promise.all([import('./detail.js'), readDetail(signal)]),
    ([{ default: detail }, data]) => detail(card, data)
  )
)
```
