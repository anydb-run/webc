# Container pentru afișarea codului pe fundal deschis și copiere cu un singur clic

Blocuri de cod și casete de comandă pe o singură linie, cu textură de sticlă și gradient subtil pe fundal deschis, cu buton de copiere integrat (pictogramă `Copy`).

## Puncte cheie de integrare

Când se afișează doar un fragment de text, utilizați `Code(dom, text)`. Indicatorul de limbă și modurile inline pot fi omise. Când comanda se modifică, apelați direct `setText(next)`; butonul de copiere va citi conținutul actualizat. La eliminarea blocului de cod, apelați `unmount()` pentru a curăța și interacțiunea de copiere.

## Exemplu de utilizare

```js
const [setText, unmount] = Code(host, 'bun x @webc.site/cli add Copy', 'sh', true)
```

## Parametri și valori returnate

- `dom`: nodul gazdă de atașare
- `text`: șirul de cod inițial, care va fi actualizat ulterior pe loc prin `setText(text)`
- `lang`: identificator opțional pentru limbă
- `inline`: dacă se activează modul compact pe o singură linie, implicit `false`
- Returnează `[setText, unmount]`: funcția de actualizare a conținutului și funcția de curățare la dezmontare
- Când există deja un nod de cod, utilizați exportul numit `codeCopy(root, code)` pentru a adăuga un buton de copiere containerului. Apelarea funcției de curățare returnate va elimina butonul, păstrând codul original.
