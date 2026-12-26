# Shirit i lehtë mesazhesh i stivuara (mbështet gjendjet normale dhe të gabimit)

Shfaq në këndin e sipërm djathtas të ekranit një shirit mesazhesh të mbivendosur, i cili mund të mbyllet manualisht ose të zhduket automatikisht.

## Pika kryesore për integrimin

Një tekst i vetëm përdor `toast(msg)` ose `toastErr(msg)`. Kur nevojiten veprime të integruara, përdorni `toastRender(render)`; `render(body, close)` mund të kthejë një funksion pastrimi. Për njoftime të vazhdueshme, vendosni kohëzgjatjen në 0 dhe ruani funksionin e mbylljes së kthyer, ta thirrni kur përfundon detyra.

## Shembull përdorimi

```js
toast('Ndryshimet u ruajtën', 3)
toastRender((body, close) => {
  body.textContent = 'Përmbajtje e personalizuar'
  close()
})
toastErr('Kërkesa në rrjet dështoi')
```

## Parametrat dhe eksportimi

- `toast(msg, timeout_s = 5, dom = null)`：shfaq një shirit njoftimi me tekst të thjeshtë dhe kthen funksionin `close()` për ta mbyllur; kur `timeout_s = 0`, nuk mbyllet automatikisht
- `toastRender(render, timeout_s = 5, dom = null)`：`render(body, close)` përdoret për përmbajtje të personalizuar dhe kthen funksionin e pastrimit
- `toastErr(msg, timeout_s = 5, dom = null)`：përdor të njëjtën zbatim bazë për të shfaqur një shirit njoftimi me tekst në stilin e kuq të gabimit
- Eksportimi parazgjedhur është i njëjtë me `toast`
