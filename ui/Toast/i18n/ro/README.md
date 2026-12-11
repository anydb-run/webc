# Bară toast suprapusă (suportă stări normale și de eroare)

În colțul din dreapta sus al ecranului, afișează sub formă de stivă bare de mesaje care pot fi închise manual sau dispar automat.

## Exemplu de utilizare

```js
toast('Modificări salvate', 3)
toastErr('Cererea de rețea a eșuat')
```

## Parametri și exporturi

- `toast(msg_or_render, timeout_s = 5, dom, cls)`: afișează bara de mesaje și returnează funcția `close()` de închidere; la `timeout_s = 0` nu se închide automat
- `toastErr(msg_or_render, timeout_s = 5, dom)`: afișează o bară de mesaje cu stil de eroare roșu
- Exportul implicit este identic cu `toast`
