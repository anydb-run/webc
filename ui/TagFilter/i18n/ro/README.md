# Selector dropdown pentru filtrarea cardurilor după etichetă

Hydratează dropdown-ul `.TagFilter` generat direct de server (structura DOM a lui `ui/Select`) într-un `Select` interactiv; după selectarea unei etichete, ascunde `.TlCard`-urile care nu corespund din scope, precum și `.TlYear`-urile fără carduri vizibile.

## Exemplu de utilizare

```js
// Scope-ul generat direct de pagină sau obținut prin clonare conține .TagFilter și .TlCard[data-tag]
const un = tagFilter(scope)
```

## Convenții

- Nodurile de opțiuni sunt `.Opt[data-val]`; un `data-val` gol înseamnă „toate". `.OptTxt` reprezintă numele etichetei, iar `.OptMeta` este opțional și indică numărul de articole.
- Cardurile `.TlCard[data-tag]` conțin slug-uri de etichete separate prin spații.
- Returnează o funcție de dezinstalare; poate fi apelată din nou pentru conținutul șuierului clonat, fiecare instanță efectuând filtrarea independent.
