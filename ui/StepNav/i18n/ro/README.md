# Navigare înainte și înapoi în același container

De fiecare dată când se deschide pagina următoare, se curăță mai întâi nodurile și ascultătorii de pe pagina anterioară. La revenire, se apelează funcția specificată pentru a reconstrui pagina, fără a stoca în cache conținutul formularelor precum parolele și codurile de verificare.

```js
const nav = StepNav(dom),
  show = (index) => {
    const body = $div(),
      [header, un_li] = nav.open(body, index ? () => show(0) : undefined),
      { init } = header()
    init(index ? 'Detalii' : 'Listă', 'Înapoi la listă')
    if (!index) {
      const button = $btn('Btn')
      $txt(button, 'Vizualizare detalii')
      $add(body, button)
      un_li.push($on(button, 'tap', () => show(1)))
    }
  }

show(0)
```

- `nav.open(body, onBack?)` montează o nouă pagină și returnează `[header, un_li]`. Adaugă funcția de curățare a acestei pagini în `un_li`.
- Când este necesar un titlu, apelați o dată `header()`. Actualizați textul cu `init(title, backLabel)` sau plasați bara de etichete în `head`. Apelați `setBack(fn)` pentru a modifica acțiunea de revenire; transmiteți `undefined` pentru a ascunde butonul de revenire.
- `nav.back()` are același efect ca apăsarea butonului de revenire. La părăsirea containerului, apelați `nav.unmount()`.
