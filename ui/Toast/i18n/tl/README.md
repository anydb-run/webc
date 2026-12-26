# Nakasalansan na magaan na message bar (sumusuporta sa normal at error state)

Sa kanang itaas na sulok ng screen, magpakita ng mga message bar na magkakapatong, na maaaring isara nang manu-mano o kusa lang na maglalaho.

## Mga Pangunahing Punto ng Integrasyon

Para sa isang teksto, gamitin ang `toast(msg)` o `toastErr(msg)`. Kapag kailangan ng naka-embed na operasyon, gamitin ang `toastRender(render)`; maaaring magbalik ang `render(body, close)` ng cleanup function. Para sa patuloy na prompt, itakda ang timeout sa 0, at i-save ang ibinalik na close function para tawagin ito sa pagtatapos ng gawain.

## Halimbawa ng paggamit

```js
Nai-save na ang mga pagbabago
toastRender((body, close) => {
  body.textContent = 'Custom na nilalaman'
  close()
})
toastErr('Hindi nabuo ang network request')
```

## Mga Parameter at Export

- `toast(msg, timeout_s = 5, dom = null)`：Nagpapakita ng text-only na notification bar at nagbabalik ng `close()` function para isara ito; kapag `timeout_s = 0`, hindi ito kusang nagsasara
- `toastRender(render, timeout_s = 5, dom = null)`：Ginagamit ang `render(body, close)` para sa custom na nilalaman at nagbabalik ng cleanup function
- `toastErr(msg, timeout_s = 5, dom = null)`：Gumagamit ng iisang underlying implementation para magpakita ng text notification bar na may pulang error style
- Ang default export ay kapareho ng `toast`
