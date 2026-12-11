# Încărcarea asincronă a modulelor și reîncercarea cu loader

Unelte asincrone de montare în sandbox scrise pur în JS; în timpul montării, afișează automat animația de încărcare [Load](../Load/) realizată exclusiv în CSS și gestionează anularea condițiilor de concurs la `import()`-urile dinamice, capturarea erorilor și randarea butonului de reîncercare la clic; la dezinstalare, recuperează automat ciclul de viață al submodulului.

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
