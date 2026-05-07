# JavaScripti kalkulaator

## Ülesande kirjeldus

Loo lihtne veebipõhine kalkulaator, mis suudab teha nelja põhitehet: liitmine, lahutamine, korrutamine ja jagamine.

## Nõuded

- Kalkulaatoril peab olema HTML-põhine kasutajaliides
- Kasutaja sisestab kaks arvu ja valib tehte
- Tulemus kuvatakse lehel **ilma lehe uuendamiseta** (kasutades JavaScripti)
- Nulliga jagamist tuleb käsitleda – kuvatakse veateade
- Kood peab olema jaotatud eraldi failidesse: `index.html`, `style.css` ja `script.js`
- Sisend peab olema valideeritud (tühja välja puhul kuvatakse veateade)

## Hindamiskriteeriumid

| Kriteerium | Kirjeldus |
|---|---|
| HTML struktuur | Korrektne semantiline struktuur, vormi kasutamine |
| JavaScript loogika | Funktsioonid on eraldatud, loogika on selge |
| Nulliga jagamine | Veateade kuvatakse korrektselt |
| Sisendi valideerimine | Tühjad ja vigased sisendid on käsitletud |
| CSS kujundus | Rakendus on visuaalselt korrektne |
| Koodi loetavus | Muutujad on nimetatud selgelt, kood on struktureeritud |

## Näidis kasutajaskeem

1. Kasutaja avab `index.html` brauseris
2. Kasutaja sisestab esimese arvu väljale "Arv 1"
3. Kasutaja sisestab teise arvu väljale "Arv 2"
4. Kasutaja valib tehte rippmenüüst (+, -, ×, ÷)
5. Kasutaja vajutab "Arvuta" nuppu
6. Tulemus kuvatakse lehel allpool vormi
