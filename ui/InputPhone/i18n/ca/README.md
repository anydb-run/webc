# Quadre d'entrada per a números de mòbil amb cerca de codis de país o regió

Fes servir [SelectSearch](https://webc.site/zh/ui/SelectSearch) per filtrar per codi de país, nom de la regió en l'idioma actual, nom en anglès o codi de regió de dos caràcters. Selecciona amb les fletxes amunt i avall, confirma amb Retorn i cancel·la amb Esc. També pots enganxar al camp del número de mòbil un número complet que comenci per +.

```js
const phone = InputPhone(form)
phone.init('Número de mòbil')
phone.setName('checkout')
```

```js
const { input, init, number, selection, unmount } = InputPhone(
  form, '+14165550123', 'CA+1'
)
init('Número de mòbil', '4165550123')
input.required = true
// Send number() when the form is submitted.
```

- El tercer paràmetre de `InputPhone(dom, value = '', selected = '')` especifica la regió i el codi de país. El valor inicial pot ser un número local o un número complet que comenci per +; els números complets es divideixen segons el codi de país més llarg.
- `init(label, hint?)` actualitza in situ l'etiqueta i l'avís del número de mòbil. Quan es canvia l'idioma de la interfície, el nom de la regió s'actualitza mitjançant `Intl.DisplayNames` del navegador.
- `input` és el quadre d'entrada del número local. Canviar de codi de país també desencadena l'esdeveniment `input` d'aquest quadre.
- `number()` retorna una cadena amb el signe + i el codi de país, sense espais, parèntesis ni guionets, conservant els zeros inicials. Retorna una cadena buida si el codi de país no és vàlid, el número local és buit, conté caràcters no digitals o el total supera els 15 dígits. Les normes de números de cada regió les valida el proveïdor del servei.
- `selection()` retorna un identificador d'opció format pel codi de regió i el codi de país, per exemple `CA+1`. En tornar a muntar el component, si es passa aquest valor es poden distingir les regions que comparteixen el mateix codi de país.
- `preference()` retorna l'identificador de la regió seleccionada; quan es fa una inferència automàtica, retorna una cadena buida. En tornar a muntar el component, si es passa aquest valor es pot conservar el comportament de coincidència automàtica.
- `unmount()` tanca el desplegable, desvincula l'emmagatzematge i elimina els nodes, els escoltadors i la subscripció als canvis d'idioma.

## Codi de país predeterminat i memòria local

Si no s'especifica cap número ni regió inicials, es prioritza la lectura del registre amb el mateix nom. Si no n'hi ha, es fa servir el `LANG` de l'idioma actual de [$i18n](https://webc.site/zh/ui/$i18n) i s'infereix la regió habitual mitjançant [country](https://webc.site/zh/ui/country). Per exemple, per a `zh` es selecciona +86, per a `zh-TW` +886 i per a `ja` +81. Si la regió no figura a la llista de missatges de text, es fa servir +86. Només els quadres d'entrada buits i sense editar adopten el codi de país predeterminat quan es canvia l'idioma.

Per defecte, no es llegeix ni s'escriu a l'emmagatzematge local. Després de cridar `setName('checkout')`, el `name` del quadre d'entrada passa a ser `checkout` i, mitjançant [storeBind](https://webc.site/zh/ui/storeBind), s'enregistren a `webc:phone:checkout` l'última regió, el darrer codi de país i el darrer número local introduïts. Les instàncies amb el mateix nom es sincronitzen dins de la mateixa pàgina i de les pestanyes del mateix origen. Els camps independents, com ara destinataris i contactes, han d'utilitzar noms diferents.

Esborrar el número conserva el codi de país. Cridar `setName('')` atura la sincronització i conserva el valor actual i els registres existents. Els números es guarden en text clar al navegador; en dispositius compartits, cal activar aquesta funció amb precaució.

## Font dels codis de país

Els codis de país s'han recopilat a partir dels [codis telefònics internacionals d'Alibaba Cloud](https://help.aliyun.com/zh/sms/product-overview/dialing-codes) i s'hi ha afegit el [codi +599 del Carib neerlandès](https://www.itu.int/dms_pub/itu-t/opb/sp/T-SP-OB.1190-2020-OAS-PDF-E.pdf#page=26) segons la [llista de destinacions de missatges de text](https://help.aliyun.com/zh/sms/product-overview/pricing-of-messages-sent-to-countries-or-regions-outside-chinese-mainland). La llista es guarda localment; l'àmbit real de tramesa depèn dels serveis de missatgeria activats.
