# Küsimuste genereerimise prompt

See dokument kirjeldab prompti, mida tuleb kasutada Claude AI-ga uute küsimusepankade loomiseks. Genereeritud JSON-fail paigutatakse vastava ülesande kausta (`input/XXX/questions.json`).

---

## Süsteemiprompt (System Prompt)

```
Sa oled tarkvara arendusõpetaja, kes koostab valikvastustega küsimusi, et kontrollida, 
kas õpilane mõistab enda poolt lahendatud ülesannet. Sinu eesmärk on testida arusaamist, 
mitte mälu – küsimused peavad kontrollima, MIKS ja KUIDAS midagi tehti, mitte lihtsalt 
MIDA tehti.
```

---

## Kasutajaprompt (User Prompt)

```
Siin on ülesande kirjeldus (assignment.md) ja lahendusfailid.

### ÜLESANDE KIRJELDUS (assignment.md):
{assignment_md sisu}

### LAHENDUSFAILID:
{iga faili nimi ja sisu}

---

Palun loo täpselt 30 valikvastustega küsimust selle ülesande kohta.

## Nõuded küsimustele:

**Raskusastmed (igast 10 küsimust):**
- `easy` (küsimused 1–10): Põhimõisted, mis on faili eesmärk, mis sündmus käivitub
- `medium` (küsimused 11–20): Miks kasutatakse teatud lahendust, mis juhtub äärjuhtumitel
- `hard` (küsimused 21–30): Turvarisikud, jõudlus, alternatiivsed lahendused, design otsused

**Iga küsimus PEAB:**
- Olema eestikeelne
- Testima ARUSAAMIST, mitte faktilist mälu (nt "Mis failinimi oli?" on KEELATUD)
- Omama täpselt 4 vastusevarianti
- Omama täpselt 1 õiget vastust
- Küsimus ja vastused peavad olema seotud lahenduse konkreetse koodiga
- Sisaldama lühikest vihjet (hint), mis suunab, kuid ei avalda vastust
- Sisaldama selgitust (explanation), mis selgitab õiget vastust pärast mängu

**Distraktorid (valed vastused) peavad:**
- Olema usutavad ja läbimõeldud
- Esindama tüüpilisi väärarusaamu
- Mitte olema ilmselgelt valed

**Korrektse vastuse positsioon:**
- Vahelduvalt A (0), B (1), C (2), D (3) – mitte alati sama positsioon

---

## Vastuse formaat (JSON):

Tagasta AINULT kehtiv JSON, ilma selgituste või markdown koodiplokita.

{
  "questions": [
    {
      "id": "XXX_e_01",
      "difficulty": "easy",
      "question": "Küsimuse tekst eesti keeles?",
      "options": [
        "Vastus A",
        "Vastus B",
        "Vastus C",
        "Vastus D"
      ],
      "correctIndex": 1,
      "hint": "Lühike suunav vihje, mis ei avalda vastust.",
      "explanation": "Täielik selgitus, miks see vastus on õige ja mida see koodis tähendab."
    }
  ]
}

ID-de formaat: ülesande_number + _ + raskusaste lühend (e/m/h) + _ + järjekorranumber
Näide: "002_m_03" (ülesanne 002, medium, kolmas küsimus)
```

---

## Näide kasutamisest (Claude API / Claude.ai)

1. Ava [claude.ai](https://claude.ai) või kasuta Anthropic API-t
2. Kopeeri ülesande kirjelduse failide sisu prompti sisse
3. Lisa lahendusfailide sisu
4. Saada prompts Claude'ile (soovitame claude-sonnet-4-6 või uuemat)
5. Kopeeri JSON-vastus faili `input/XXX/questions.json`
6. Kontrolli, et JSON on kehtiv (kasuta jsonlint.com vms)

---

## Kvaliteedikontroll

Enne JSON-i lisafaili kontrolli:
- [ ] Iga küsimusel on täpselt 4 vastust
- [ ] Iga küsimusel on täpselt 1 `correctIndex` (0–3)
- [ ] `correctIndex`-i väärtused on hajutatud (mitte alati 1)
- [ ] Küsimused kontrollivad arusaamist, mitte ainult faktilist teadmist
- [ ] Eesti keele õigekiri on korrektne
- [ ] Raskusastmete jaotus: 10 easy + 10 medium + 10 hard = 30 kokku
- [ ] JSON on süntaktiliselt korrektne

---

## Mida AI kasutab küsimuste koostamisel

Rakendus **ei** kasuta AI-d reaalajas – küsimused on eelgenereeritud ja salvestatud JSON-faili.

AI roll on:
1. Lugeda `assignment.md` ja lahendusfailide koodi
2. Tuvastada olulised kontseptsioonid, disainiotsused, potentsiaalsed probleemid
3. Luua sisukad küsimused, mis kontrollivad sügavat arusaamist
4. Genereerida usutavad distraktorid tüüpiliste väärarusaamade põhjal

Rakendus valib igaks mänguks 5 lihtsat + 5 keskmist + 5 rasket küsimust juhuslikult, 
tagades, et iga mäng on osaliselt erinev.
