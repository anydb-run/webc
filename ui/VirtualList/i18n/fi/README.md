# VirtualList virtuaaliluettelo

Käytettynä yhdessä `Scroll`-komponentin kanssa renderöi pitkiä luetteloita näkyvän alueen perusteella. Tukee rivinvaihtoa ja yhtä korkeita ruudukkorivejä. Esimerkissä on kymmenentuhatta merkintää.

`VirtualList(view, list, estimate, render, grid = false)` palauttaa `{ init, reveal, unmount }`.

- `view`-parametrina annetaan `scrollView(inner)`, ja `list` on elementti, joka sisältää vaihtoehdot, yleensä `inner`.
- `estimate` määrittää rivin arvioitu korkeus pikseleinä, ilman ruudukon välejä. Monisarakkeiselle ruudukolle anna `grid = true`.
- `render(start, end)` päivittää suorat lapsialkiot synkronisesti. Alue sisältää alkupisteen mutta ei loppupistettä. Napsautuksessa paikallinen järjestysnumero lisätään `start`-arvoon.
- `init(count)` nollaa sijainnin, kun data muuttuu. Enintään 32 kohdan tapauksessa renderöidään kaikki suoraan.
- `reveal(index, block)` siirtää näkymän haluttuun kohtaan. Oletusarvolla vieritetään vain tarvittava matka; voidaan myös antaa `'center'` kesittämistä varten.
- `unmount()` poistaa kuuntelijat ja palauttaa placeholder-tyylit. Luettelon lapsialkioiden hoidosta vastaa kutsuja.
