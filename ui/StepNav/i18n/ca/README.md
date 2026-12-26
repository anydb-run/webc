# Avançar i tornar enrere dins del mateix contenidor

Cada vegada que s'obre la pàgina següent, primer es netegen els nodes i els escoltadors de la pàgina anterior. En tornar, es crida la funció especificada per reconstruir la pàgina, sense emmagatzemar en memòria cau continguts de formularis com ara contrasenyes o codis de verificació.

```js
const nav = StepNav(dom),
  show = (index) => {
    const body = $div(),
      [header, un_li] = nav.open(body, index ? () => show(0) : undefined),
      { init } = header()
    init(index ? 'Detalls' : 'Llista', 'Tornar a la llista')
    if (!index) {
      const button = $btn('Btn')
      $txt(button, 'Veure detalls')
      $add(body, button)
      un_li.push($on(button, 'tap', () => show(1)))
    }
  }

show(0)
```

- `nav.open(body, onBack?)` munta una pàgina nova i retorna `[header, un_li]`. Afegeix la funció de neteja d'aquesta pàgina a `un_li`.
- Quan calgui un títol, crida `header()` una vegada. Actualitza el text amb `init(title, backLabel)` o insereix la barra de pestanyes a `head`. Crida `setBack(fn)` per canviar l'acció de tornada; passa `undefined` per amagar el botó de tornada.
- `nav.back()` fa el mateix que fer clic al botó de tornada. En sortir del contenidor, crida `nav.unmount()`.
