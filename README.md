# Miljonimäng – Ülesande Validaator

## Projekti kirjeldus

Miljonimäng on veebipõhine haridusrakendus, mis kontrollib, kas õppija mõistab enda (või kellegi teise) poolt lahendatud ülesannet. Rakendus töötab „Kes tahab saada miljonäriks?" põhimõttel: kasutajale esitatakse järjest 15 valikvastustega küsimust, mis lähevad järjest keerulisemaks.

Küsimused on genereeritud Claude AI abil vastava ülesande kirjelduse ja lahendusfailide põhjal ning salvestatud eelnevalt JSON-failidena. Rakendus töötab täielikult brauseris ilma serverita.

## Kasutatud tehnoloogiad

| Tehnoloogia | Eesmärk |
|---|---|
| HTML5 / CSS3 | Kasutajaliides |
| Vanilla JavaScript (ES2020) | Mängu loogika |
| marked.js (CDN) | Markdown-i kuvamine |
| highlight.js (CDN) | Koodi süntaksivärvus |
| Claude AI (eelgenereerimiseks) | Küsimuste loomine |
| GitHub Pages | Hosting |

## Käivitamise juhend

### Kiirkäivitus (lokaalse serveriga)

Rakendus kasutab `fetch()` API-d JSON-failide laadimiseks. Seetõttu **ei tööta** rakendus, kui avada `index.html` otse failisüsteemist (`file://`). Vaja on lokaalne veebiserver.

**VS Code Live Server:**
1. Paigalda laiendus [Live Server](https://marketplace.visualstudio.com/items?itemName=ritwickdey.LiveServer)
2. Ava projekt VS Code'is
3. Vajuta `Go Live` (paremas alanurgas)
4. Brauser avab `http://127.0.0.1:5500`

**Python:**
```bash
python -m http.server 8000
# Ava: http://localhost:8000
```

**Node.js (npx):**
```bash
npx serve .
# Ava kuvatav aadress
```

### GitHub Pages deploy

1. Laadi projekt GitHubi
2. Mine repo seadetesse → Pages → Source: `main` branch, root
3. Rakendus on saadaval: `https://kasutajanimi.github.io/miljonimang/`

## Input-kausta struktuur

```
input/
  001/
    assignment.md        # Ülesande kirjeldus (kohustuslik)
    questions.json       # Küsimustepank 30 küsimusega
    index.html           # Lahendusfail (näideteks)
    style.css
    script.js
  002/
    assignment.md
    questions.json
    app.js
  003/                   # Uue ülesande lisamine
    assignment.md
    questions.json
    ...
```

### Uue ülesande lisamine

1. Loo kaust `input/003/`
2. Lisa `assignment.md` ülesande kirjeldusega
3. Lisa lahendusfailid
4. Genereeri `questions.json` AI abi kasutades (vt `prompts/question-generation.md`)
5. Lisa sissekanne `data/assignments.json`:

```json
{
  "id": "003",
  "title": "Ülesande pealkiri",
  "description": "Lühikirjeldus.",
  "assignmentFile": "input/003/assignment.md",
  "solutionFiles": [
    { "name": "fail.js", "path": "input/003/fail.js" }
  ],
  "questionsFile": "input/003/questions.json",
  "tags": ["JavaScript", "API"]
}
```

## AI küsimuste genereerimise loogika

Küsimused **ei** genereerita reaalajas – need on eelnevalt AI abil loodud ja salvestatud `questions.json` faili.

**Küsimuste struktuur:**
- 30 küsimust ülesande kohta: 10 lihtsat + 10 keskmist + 10 rasket
- Iga mäng valib juhuslikult: 5 lihtsat (küsimused 1–5) + 5 keskmist (6–10) + 5 rasket (11–15)
- Küsimused testivad arusaamist, mitte faktilist mälu

**Genereerimise protsess:**
1. Kopeeri `prompts/question-generation.md` sisust prompts
2. Lisa `assignment.md` sisu ja lahendusfailide kood
3. Saada Claude AI-le (claude-sonnet-4-6 või uuem)
4. Salvesta JSON-vastus `input/XXX/questions.json`

## Mängu reeglid

### Punktid

| Küsimus | Punktid | Turvatase |
|---|---|---|
| 1 | 100 | |
| 2 | 200 | |
| 3 | 300 | |
| 4 | 500 | |
| **5** | **1 000** | **✅ Turvatase** |
| 6 | 2 000 | |
| 7 | 4 000 | |
| 8 | 8 000 | |
| 9 | 16 000 | |
| **10** | **32 000** | **✅ Turvatase** |
| 11 | 64 000 | |
| 12 | 125 000 | |
| 13 | 250 000 | |
| 14 | 500 000 | |
| **15** | **1 000 000** | **✅ Võit** |

Vale vastuse korral langeb tulemus viimasele saavutatud turvatasemele (0 → 1 000 → 32 000).

### Õlekõrred (igaüht saab kasutada 1 kord)

| Õlekõrs | Kirjeldus |
|---|---|
| 🎲 50:50 | Eemaldatakse kaks valet vastusevarianti |
| 💡 Vihje | Kuvatakse suunav vihje (ei avalda vastust) |
| 👥 Publik | Simuleeritakse publikuhääletus (õige vastus saab suurema tõenäosusega rohkem hääli lihtsamate küsimuste puhul) |

## Teadaolevad piirangud

- Rakendus ei tööta, kui avada otse `file://` protokolliga (vajalik HTTP server)
- Küsimused on eelgenereeritud – küsimustepank ei muutu automaatselt koos lahendusega
- Uue ülesande lisamine nõuab käsitsi JSON-faili muutmist
- Ei ole kasutajate süsteemi ega tulemuste salvestamist

## Edasiarenduse võimalused

- [ ] Kasutajate süsteem ja tulemuste ajalugu (localStorage)
- [ ] Õpetaja vaade: ülesannete haldamine veebiliideses
- [ ] Reaalajas AI küsimuste genereerimine (Anthropic API)
- [ ] Küsimuste uuesti genereerimise nupp
- [ ] Mänguajalugu ja statistika
- [ ] Kahemängu mode (võistlus kahe mängija vahel)
- [ ] Failide automaatne laadimine input/ kaustast (Node.js server)
- [ ] Mobiilirakendus (PWA)

## Arendusprotsessi ülevaade

Rakendus on ehitatud iteratiivselt, alustades minimaalse toimiva versiooniga (MVP):

**Sprint 1 – MVP:**
- Ülesannete nimekirja kuvamine
- Ülesande valimine ja `assignment.md` kuvamine
- Staatilise küsimustepanga laadimine
- Põhiline mängutsükkel (küsimus → vastus → tulemus)

**Sprint 2 – Mängu loogika:**
- Punktiredeli kuvamine
- Turvatasemete loogika
- Valikvastuste visuaalne tagasiside
- Selgituste kuvamine pärast vastust

**Sprint 3 – Õlekõrred ja viimistlus:**
- 50:50 õlekõrs
- Vihjete süsteem
- Publikuhääletuse simulatsioon
- Disaini viimistlus (miljonimängu teema)
