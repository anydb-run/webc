# Componentă Markdown ușoară și sigură pentru randare

Randează textul Markdown în noduri de layout pe o pânză integrată, filtrează protocoalele de link periculoase și încorporează blocuri de cod `Code` cu butoane de copiere.

## Puncte cheie de integrare

Transmiteți containerul și textul Markdown pentru a afișa conținutul principal; blocurile de cod și butonul de copiere sunt montate de componentă. Dacă apelantul a generat deja HTML static, folosiți `mdHydrate(root)` pentru a prelua blocurile de cod și a evita rerandarea conținutului principal.

## Exemplu de utilizare

```js
const [setMd, unmount] = Md(host, '# Titlu\n\nConținut principal')
```

Textul codului se afișează imediat. La întâlnirea unui bloc de cod se încarcă `Code` și `Copy`; în timpul așteptării, în colțul din dreapta sus se afișează un text mic „Load". Chiar dacă încărcarea eșuează, textul poate fi selectat manual. Creați opțiunile de randare prin `mdOptions()` din [markdown](https://webc.site/zh/ui/markdown) și transmiteți-le ca al patrulea parametru. Apelați `setMd(next_md, next_opt)` pentru a actualiza conținutul; la dezmontare, apelați `unmount()`.

## Parametri și exporturi

- Exportul implicit `Md(dom, md_text = '', codeMount, opt = MD_DEFAULT, onTitle)`: montează containerul documentului și returnează `[setMd, unmount]`. `setMd(next_md, next_opt)` înlocuiește conținutul principal și opțiunile.
- `codeMount(host, code, lang)` permite personalizarea blocurilor de cod. `host` este nodul de rezervare pentru blocul de cod, `code` este textul codului, iar `lang` este identificatorul limbajului din delimitatorul cu cratime. A doua valoare returnată servește drept funcție de dezmontare. Dacă este omis, se utilizează componenta internă `Code` și butonul de copiere.
- `opt` acceptă opțiunile de randare din [markdown](https://webc.site/zh/ui/markdown), inclusiv `breaks`, `strip_h1`, `heading_ids`, `ext_blank`, `href_prefix`, `src_prefix`, `hrefResolve`, `mathRender` și `font_url`.
- Callback-ul opțional `onTitle(title)` primește sincron primul titlu de nivel 1 la prima randare și la fiecare înlocuire a conținutului principal. În absența unui titlu, primește un șir vid. Poate fi folosit direct pentru a actualiza titlul unei ferestre pop-up.
- Dacă aveți nevoie doar să citiți titlul și metadatele, importați `mdBrief` din `@webc.site/ui/markdown.js` pentru a evita încărcarea stilurilor componentei.
- Exportul numit `mdSplit(md_text = '')`: extrage primul titlu de tip `# ` ca rezumat și returnează `[brief, body, meta]`.
- Exportul numit `mdRender(host, md_text = '', codeMount, opt = MD_DEFAULT, onTitle)`: randează direct conținutul în nodul specificat și returnează funcția de curățare.
- Export numit `mdHydrate(root)`: Pentru blocurile de cod `pre.MdCode` renderizate static, înconjoară automat conținutul cu un container și atașează butonul de copiere `Copy`, returnând funcția de dezinstalare
