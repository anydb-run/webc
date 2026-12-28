# Determinarea stării de introducere prin tastatură și declanșarea accesibilității

Furnizează determinarea elementelor de introducere editabile și legarea activării prin tastele Enter / Space, pentru utilizare cu butoane personalizate și comenzi rapide globale.

## Puncte cheie de integrare

Pentru a integra activarea de la tastatură pentru un control personalizat, utilizați `onKeyTap(el, fn)` pentru a lega tastele Enter și Spațiu, iar la dezinstalare, apelați funcția de dezlegare returnată. Butonurile native au deja comportament de activare de la tastatură. Pentru scurtăturile de pagină, puteți exclude mai întâi intrarea în câmpuri de text cu `isEditable(event.target)`.

## Exemple de utilizare

```js
import { isEditable, onKeyTap } from './ui/key/_.js'

if (!isEditable(e.target)) openSearch()
const un = onKeyTap(btn_el, () => handleClick())
```

## Interfețe de export

- `isEditable(el)`：Determină dacă un nod este `INPUT`, `TEXTAREA`, `SELECT` sau o zonă editabilă
- `onKeyTap(el, fn)`：Leagă declanșarea prin tastele `Enter` și `Space` pentru nodurile care nu sunt butoane native și returnează funcția de deslegare

## Liste, grile și file

- `verticalStep(event)` returnează `-1` pentru tasta săgeată în sus și `1` pentru tasta săgeată în jos.
- `horizontalStep(event, root?)` gestionează tastele săgeată stânga/dreapta în funcție de direcția de citire. În mod implicit, folosește direcția documentului; când se transmite un container, se evaluează după direcția reală de așezare a acestuia.
- Ace două funcții blochează doar comportamentul implicit al tastelor săgeată corespunzătoare. Celelalte taste, tastele apăsate în timpul introducerii prin IME și evenimentele deja procesate returnează `0`.
- `cycleIndex(index, delta, size)` face ciclu la capetele listei cu un pas de `1` sau `-1`. Când nu este selectat nimic, începe de la primul sau ultimul element; pentru o listă goală, returnează `-1`.
