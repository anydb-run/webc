# Componentă buton pictogramă de copiere cu un singur clic (cu indicație tip balon și resetare automată)

La trecerea cu mouse-ul, se afișează „Copiere”. După scrierea în clipboard, se afișează „Copiat”; dacă browserul refuză scrierea, se afișează „Eșec la copiere”. Notificarea se resetează automat după două secunde.

## Puncte cheie pentru integrare

Treceți funcția care obține textul către `Copy(dom, textGet)`. De exemplu, pentru a copia conținutul unui câmp de introducere, folosiți `Copy(dom, () => input.value)`, valoarea curentă fiind citită doar la clic. Modificarea textului nu necesită remontare. La părăsirea paginii, apelați funcția de demontare returnată.

## Exemplu de utilizare

```js
const unmount = Copy(container, () => 'https://webc.site')
```

## Descrierea parametrilor

- `dom`: nodul țintă de montare
- `textGet()`: funcția care citește textul de copiat la fiecare clic, trebuie să returneze un șir de caractere
- Valoare returnată: funcția de curățare `unmount()`, care distruge evenimentele, temporizatoarele și abonarea la limbă
