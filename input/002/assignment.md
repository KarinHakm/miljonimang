# JSON-andmete kuvamine

## Ülesande kirjeldus

Loo veebileht, mis laadib andmed JSON-failist `fetch()` API abil ja kuvab need dünaamiliselt DOM-is.

## Nõuded

- Kasuta `fetch()` API-t JSON-andmete laadimiseks kohalikust failist
- Parsi vastus `.json()` meetodiga
- Kuva andmed dünaamiliselt DOM-is `createElement()` või `innerHTML` abil
- Näita laadimise olekut (nt "Laen andmeid…") andmete laadimise ajal
- Käsitle vead – kui laadimine ebaõnnestub, kuva kasutajale veateade
- Kasuta `async/await` süntaksit

## Hindamiskriteeriumid

| Kriteerium | Kirjeldus |
|---|---|
| fetch() kasutamine | Andmed laaditakse async/await abil |
| DOM uuendamine | Andmed kuvatakse dünaamiliselt loodud elementidena |
| Laadimise olek | Kasutaja näeb laadimise indikaatorit |
| Veakäsitlus | Vea korral kuvatakse informatiivne teade |
| Koodi struktuur | Funktsioonid on eraldatud, loogika on selge |
| Massiivimeetodid | forEach() või map() kasutusel andmete töötlemisel |

## Näidis kasutajaskeem

1. Kasutaja avab lehe – näeb teksti "Laen andmeid…"
2. `fetch()` laeb `data.json` faili
3. Vastus parsitakse `.json()` meetodiga
4. Iga kirje kuvatakse dünaamiliselt loodud DOM-elemendina
5. Kui laadimine ebaõnnestub, asendatakse indikaator veateatega
