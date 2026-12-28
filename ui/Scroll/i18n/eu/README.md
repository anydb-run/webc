# Arin birtual gainjartutako sarraila-barraren edukiontzia

Jatorrizko sarraila-barrak ezkutatu eta bi ardatzetan (bertikalean zein horizontalean) flotagarriko arrastatze-irristagailuak marraztu.

## Konexio-puntu nagusiak

Lehenik emaraileari biraka ditzakeen altuera edo zabalera bat utzi, eta ondoren atalpeko edukia itzultzen den `inner`-ri lotu. Edukia asinkronoki txertatu, ezabatu edo ezkututik ikusgarri bihurtu ondoren, deitu `sync()`-i barra birakaria eguneratzeko. Desinstalatzeko, garbitu lehenik atalpeko edukia, eta deitu gero `unmount()`-i.

## Erabilera-adibidea

```js
const [inner, sync, unmount] = Scroll(container, 'v')
$add(inner, $div('Content'))
sync()
```

## Parametroak eta itzulketa-balioak

- `dom`：Kanpoko altuera edo zabalera finkatutako nodo ama
- `axis`：biratze- norabidea, `'v'` (bertikala) edo `'h'` (horizontal)
- `cls` estilo-klase gehigarria da. Altuera finkorik ez duten zerrenda bertikalek —adibidez, menu erorkinak— `Scroll(container, 'v', 'Fit')` erabil dezakete; barra birakariaren osagaiaren nodo nagusian, `.Scroll.V.Fit`-n, `max-height` ezarri behar da. Eduki gutxi dagoenean, altuera edukira murrizten da; muga gainditzen denean, berriz, espazioa bereizten zaio automatikoki barra birakariari.
- Itzuli `[inner, sync, unmount]`: edukiaren edukiontzia, neurriak berrikalkulatzeko funtzioa eta suntsitzeko funtzioa
- Korapilatzea, kokapena edo berrezarpena monitorizatu behar denean, erabili esportazio izendatua `scrollView(inner)` benetako korapilatzeko nodoa lortzeko.
