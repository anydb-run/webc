# Component lleuger i segur per renderitzar Markdown

Renderitza text Markdown en nodes de maquetació integrats al llenç, filtra protocols d'enllaç perillosos i incorpora blocs de codi `Code` amb botó de còpia.

## Exemple d'ús

```js
const [setMd, unmount] = Md(host, '# Títol\n\nContingut del cos')
```

## Paràmetres i exportacions

- Exportació per defecte `Md(dom, md_text)`: munta el contenidor del document i retorna `[setMd, unmount]`
- Exportació anomenada `mdSplit(md_text)`: extreu la primera línia `# ` com a resum i retorna `[brief, body]`
- Exportació anomenada `mdRender(host, md_text)`: renderitza directament el contingut al node especificat i retorna la funció de neteja
- Exporta amb nom `mdHydrate(root)`: per als blocs de codi `pre.MdCode` renderitzats estàticament, envolta automàticament en un contenidor i hi munta un botó de copiar `Copy`; retorna la funció de desmuntatge
