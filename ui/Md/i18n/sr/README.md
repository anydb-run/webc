# Лаки безбедни Markdown компонент за рендеринг

Рендерира Markdown текст у чворове за распоред на платну без прекида, филтрира опасне протоколе линкова и уграђује `Code` блокове кода и дугме за копирање.

## Пример употребе

```js
const [setMd, unmount] = Md(host, '# Наслов\n\nСадржај текста')
```

## Параметри и извози

- Подразумевани извоз `Md(dom, md_text)`: монтира контејнер документа и враћа `[setMd, unmount]`
- Именовани извоз `mdSplit(md_text)`: извлачи први ред `# ` као сажетак и враћа `[brief, body]`
- Именовани извоз `mdRender(host, md_text)`: директно рендерира садржај у задати чвор и враћа функцију за чишћење
- Izvezi funkciju `mdHydrate(root)`: automatski obuhvata kontejnerom blokove koda `pre.MdCode` koji se statički renderuju i montira dugme za kopiranje `Copy`, a zatim vraća funkciju za deinstalaciju
