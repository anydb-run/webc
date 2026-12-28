# Editatu lerro bakarreko testua bere lekuan

Erabiltzaile-izenentzat, ezizenentzat eta antzeko testu laburretarako egokia. Klikatu boligrafoan edo egin klik bikoitzean uneko balioan; sarrera-koadroak lerroa ordezkatu eta jatorrizko testua hautatuko du. Sakatu Enter edo klikatu ezkutukoa gordetzeko; sakatu Esc edo klikatu gurutzea bertan behera uzteko. Fokua bestelera lekualdatzean, zirriborroa gordetzen da.

```js
const [init, start, unmount] = InlineEdit(dom, 'Mira', rename, onSaved, 'nickname')
init('Erabiltzaile-izena', 'Erabiltzaile-izen hau dagoeneko erabiltzen ari da')
```

- `rename(value)` funtzioak hasiera eta amaiera hutsuneak kendutako testua jasotzen du. Gordetzeak arrakasta izan badu, `1` itzultzen du; baztertzen bada, `0`. Sare-akatsak zuzenean salbuespena jaurtitzen du. Itzulketa asinkronoa onartzen du.
- Eduki hutsik ezin da bidali. Edukia aldatu ez bada, zuzenean estaltzen da. Gordetzeko saiakera gertatzen bada, sarrera gordetzen da; aldatu ondoren, berriz saia daiteke. `onSaved(value)` aukerakoa soilik deitzen da benetako aldaketa arrakastaz gauzatzen denean.
- Azken parametroa sarrera-koadro jatorrizkoaren `autocomplete` da; balio lehenetsia `off` da.
- `init(title, invalid?)` funtzioak etiketa eta uko-oharra eguneratzen ditu. Hizkuntza aldatzean berriz deitu daiteke; uneko sarrera aldatu gabe geratzen da.
- Kanpoko botoiek `start()` deitu dezakete edizioa hasteko. Orrialdea utzi aurretik, `unmount()` deitu.

Sarrera-koadro batzuk batera bidaltzeko, [EditRow](https://webc.site/zh/ui/EditRow) elementuaren `editForm` erabil daiteke formularioa orrialde bereizi batean muntatzeko.
