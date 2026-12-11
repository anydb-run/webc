# Nakasalansan na magaan na message bar (sumusuporta sa normal at error state)

Sa kanang itaas na sulok ng screen, magpakita ng mga message bar na magkakapatong, na maaaring isara nang manu-mano o kusa lang na maglalaho.

## Halimbawa ng paggamit

```js
Nai-save na ang mga pagbabago
toastErr('Hindi nabuo ang network request')
```

## Mga Parameter at Export

- Nagpapakita ng prompt bar at nagbabalik ng `close()` function para isara ito; kapag `timeout_s = 0`, hindi ito kusang nagsasara
- Nagpapakita ng prompt bar na may pulang istilo para sa error
- Ang default export ay kapareho ng `toast`
