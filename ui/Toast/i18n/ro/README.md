# Bară toast suprapusă (suportă stări normale și de eroare)

În colțul din dreapta sus al ecranului, afișează sub formă de stivă bare de mesaje care pot fi închise manual sau dispar automat.

## Puncte cheie de integrare

O singură linie de text se afișează cu `toast(msg)` sau `toastErr(msg)`. Când este necesară o acțiune încorporată, se folosește `toastRender(render)`; `render(body, close)` poate returna o funcție de curățare. Pentru notificările persistente, setați timeout-ul la 0 și salvați funcția de închidere returnată pentru a o apela la finalizarea sarcinii.

## Exemplu de utilizare

```js
toast('Modificări salvate', 3)
toastRender((body, close) => {
  body.textContent = 'Conținut personalizat'
  close()
})
toastErr('Cererea de rețea a eșuat')
```

## Parametri și exporturi

- `toast(msg, timeout_s = 5, dom = null)`：Afișează o bară de notificare cu text simplu și returnează funcția `close()` pentru închidere; când `timeout_s = 0`, nu se închide automat
- `toastRender(render, timeout_s = 5, dom = null)`：`render(body, close)` personalizează conținutul și returnează funcția de curățare
- `toastErr(msg, timeout_s = 5, dom = null)`：Utilizează aceeași implementare de bază pentru a afișa o bară de notificare cu text în stil roșu de eroare
- Exportul implicit este identic cu `toast`
