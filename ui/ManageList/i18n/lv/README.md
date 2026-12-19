# Saraksts ar prioritātēm un darbību izvēlni

Elementi tiek rādīti prioritātes dilpošā secībā; elementiem ar vienādu prioritāti saglabā sākotnējo secību. Piemērots, lai pašreizējo kontu vai galveno kontaktinformāciju izvietotu pirmajā rindā. Sākotnējais saraksts netiek mainīts.

```js
const unmount = ManageList(
  dom,
  [['Mira', 2], ['Kai', 1]],
  ([, state]) => state,
  ([name], { row, menu }) => {
    const label = $span(),
      init = menu([[() => select(name)]])
    $txt(label, name)
    $add(row, label)
    init(name, ['Izvēlēties'])
  }
)
```

`render(item, { row, tools, menu, un_li })` tiek izpildīts reizi katram datu elementam. Galveno saturu pievienojiet `row`, avatāru vai papildu pogas — `tools`. Ja rīku apgabals ir tukšs, tas tiek automātiski izlaists.

`menu([[pick, iconClass?], ...])` izmanto [DropMenu](https://webc.site/zh/ui/DropMenu); pēc izvēles tiek izsaukts `pick(trigger)`. Atgrieztā funkcija `init(title, label_li)` ļauj vietā atjaunināt tekstu. Papildu klausītājus un apakškomponentu tīrīšanas funkcijas pievienojiet `un_li`; pamežot lapu, izsauciet `unmount()`.

## Parametri un eksportēšana

`ManageList(dom, item_li, priority, render)` atgriež atinstalēšanas funkciju.

- `dom` ir pieslēgšanas konteiners, `item_li` — sākotnējo datu masīvs, `priority(item)` atgriež skaitlisku prioritāti; elementi tiek stabili sakārtoti prioritātes dilpošā secībā, un sākotnējais masīvs netiek mainīts.
- `render(item, context)` izveido saturu katram datu elementam; `context` satur `row`, `tools`, `menu` un `un_li`. `row` ir galvenās rindas mezgls, `tools` — rīku apgabala mezgls, bet `un_li` apkopo klausītājus un apakškomponentu tīrīšanas funkcijas.
- `menu(action_li)` izveido darbību izvēlni; katrs `action_li` elements ir `[pick, iconClass?]`, un funkcija atgriež DropMenu inicializēšanas funkciju `init(title, label_li)`.
