# WebC

Components web funcionals minimalistes, compilació multilingüe amb zero sobrecàrrega en temps d'execució i motor d'estacions HTML estàtiques + illes dinàmiques.

## Disseny principal

- Desacoblament del marc en temps d'execució: els components només exporten funcions pures `(dom, ...args) => unmount` que controlen directament el DOM natiu mitjançant primitives `$` de granularitat fina
- Macro `$i18n` en temps de compilació: durant la fase de construcció, el text multilingüe es compila directament en paquets de llengua fragmentats sota demanda, amb ranures numèriques i zero sobrecàrrega de tancaments dispersos
- Cadena de distribució sense dependències: `webc dl` i `webc pub` generen codi font de components que no requereixen instal·lació amb npm i es poden importar directament mitjançant una URL ESM del navegador o utilitzar després de copiar-lo localment
- Prioritat a l'estàtic, illes dinàmiques (SSG + Islands): la documentació principal, la navegació, el catàleg de components i les fórmules MathML es generen directament en HTML semàntic complet durant la construcció; la cerca, el canvi d'idioma, la còpia de codi i els entorns aïllats dels components s'afegeixen progressivament mitjançant illes lleugeres

> [!TIP]
> Executeu `bun dev` al terminal per previsualitzar aquest lloc en temps real a `http://127.0.0.1:3000`; admet actualització en calent de fitxers `.md`, `.pug` i `.nt`.

## Primeres passes ràpides

```sh
bun dev
bun site --ext .html --preview
```
