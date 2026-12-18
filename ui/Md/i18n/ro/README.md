# Componentă Markdown ușoară și sigură pentru randare

Randează textul Markdown în noduri de layout pe o pânză integrată, filtrează protocoalele de link periculoase și încorporează blocuri de cod `Code` cu butoane de copiere.

## Exemplu de utilizare

```js
const [setMd, unmount] = Md(host, '# Titlu\n\nConținut principal')
```

## Parametri și exporturi

- Exportul implicit `Md(dom, md_text)`: montează containerul documentului și returnează `[setMd, unmount]`
- Exportul numit `mdSplit(md_text)`: extrage prima linie `# ` ca rezumat și returnează `[brief, body]`
- Exportul numit `mdRender(host, md_text)`: randează direct conținutul în nodul specificat și returnează funcția de curățare
- Export numit `mdHydrate(root)`: Pentru blocurile de cod `pre.MdCode` renderizate static, înconjoară automat conținutul cu un container și atașează butonul de copiere `Copy`, returnând funcția de dezinstalare
