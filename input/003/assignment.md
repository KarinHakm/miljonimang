# To-do nimekiri localStorage'iga

## Ülesande kirjeldus

Loo to-do rakendus, mis salvestab ülesanded brauseri `localStorage`'i, nii et need püsivad ka pärast lehe värskendamist.

## Nõuded

- Kasutaja saab lisada uusi ülesandeid tekstiväljalt
- Kasutaja saab ülesandeid märkida tehtuks (visuaalne muutus)
- Kasutaja saab ülesandeid kustutada
- Kõik ülesanded salvestatakse `localStorage`'i automaatselt iga muudatuse järel
- Rakendus laadib `localStorage`'ist olemasolevad andmed lehe avamisel
- Tühja ülesande lisamine peab olema blokeeritud

## Hindamiskriteeriumid

| Kriteerium | Kirjeldus |
|---|---|
| localStorage kasutamine | Andmed salvestatakse ja laaditakse korrektselt |
| JSON serialiseerimine | JSON.stringify() ja JSON.parse() kasutatakse õigesti |
| DOM uuendamine | UI uuendub kohe pärast iga muudatust |
| Tühja sisendi blokeerimine | Kasutaja ei saa lisada tühja ülesannet |
| Kustutamise funktsioon | Ülesandeid saab kustutada |
| Tehtuks märkimine | Ülesandeid saab tehtuks märkida |

## Näidis kasutajaskeem

1. Kasutaja avab rakenduse – näeb eelmisi ülesandeid (kui on)
2. Kasutaja sisestab uue ülesande ja vajutab Enter või "Lisa" nuppu
3. Ülesanne ilmub nimekirja ja salvestatakse localStorage'i
4. Kasutaja klikib ülesandel – see märgitakse tehtuks (yläviiva efekt)
5. Kasutaja vajutab prügikasti ikooni – ülesanne kustutatakse
6. Kasutaja uuendab lehte – kõik ülesanded on alles
