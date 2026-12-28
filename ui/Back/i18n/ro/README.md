# Buton circular de întoarcere cu sticlă mată

Buton circular de întoarcere cu sticlă mată, conform specificațiilor butoanelor globale de instrumente, care suportă redirecționarea prin link și callback-uri personalizate la clic.

## Puncte cheie pentru integrare

La momentul legării, este suficient să transmiteți `Back(dom, href)`. La integrarea rutării, transmiteți și `onTap(event)`; componenta va bloca redirecționarea implicită a linkului, iar funcția de callback va decide destinația. Pentru butoane simple, folosiți o adresă goală. Pentru a elimina navigarea, apelați funcția de dezinstalare returnată.

## Exemplu de utilizare

```js
const unmount = Back(nav_left, '/', () => history.back())
```

## Parametri și valori returnate

- `dom`：nodul gazdă de montare
- `href`：adresa linkului de redirecționare, implicit `'/'`; dacă se transmite un șir vid, se randează ca un buton clicabil
- `onTap(e)`：callback opțional la clic
- Valoare returnată：funcția de curățare `unmount()`, care elimină nodul și eliberează abonamentele la evenimente și la limbă
