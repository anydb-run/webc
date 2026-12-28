# Kontejneri për shfaqjen e kodit me ngjyrë të lehtë dhe kopjimi me një klikim

Blloqe kodi dhe kuti komandash me një rresht, me pamje xhami dhe gradient të lehtë, me buton kopjimi të integruar me ikonën `Copy`.

## Pika kryesore për integrimin

Kur shfaqni vetëm një fragment teksti, përdorni `Code(dom, text)`. Identifikuesi i gjuhës dhe modelet brenda rreshtit mund të lëhen anash. Kur komanda ndryshon, thirrni drejtpërdrejt `setText(next)`; butoni i kopjimit do të lexojë përmbajtjen e përditësuar. Kur hiqet blloku i kodit, thirrni `unmount()` për të pastruar njëkohësisht edhe ndërveprimin e kopjimit.

## Shembull përdorimi

```js
const [setText, unmount] = Code(host, 'bun x @webc.site/cli add Copy', 'sh', true)
```

## Parametrat dhe vlerat e kthyera

- `dom`：nyja pritëse ku montohet komponenti
- `text`：Vargu fillestar i kodit, i cili më pas përditësohet në vend me `setText(text)`
- `lang`：identifikuesi i gjuhës, i opsionalë
- `inline`：nëse aktivizohet moda kompakte me një rresht për komandat, vlera parazgjedhëse `false`
- Kthen `[setText, unmount]`：funksioni për përditësimin e përmbajtjes dhe funksioni pastrues për çmontimin
- Kur ekziston tashmë një nyje kodi, përdorni eksportimin e emërtuar `codeCopy(root, code)` për t'i shtuar butonin e kopjimit enësisë. Funksioni i pastrimit që kthehet mund të heqë butonin duke ruajtur kodin fillestar.
