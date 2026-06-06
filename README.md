# IPI Akademija - Web Programiranje Projekat 1

## 📖 Opis projekta

Ovaj projekat je web stranica **IPI Akademije** izrađena u okviru predmeta Web Programiranje (2025/2026), na Internacionalnoj poslovno-informacionoj akademiji Tuzla. Projekat uključuje kompletnu web stranicu akademije sa svim proširenjima i novim funkcionalnostima prema zahtjevima Projekta 1.

---

## 🗂️ Struktura projekta

```
ipi-akademija/
├── index.html              # Početna stranica - O kursevima
├── popis.html              # Popis kurseva
├── raspored.html           # Raspored kurseva (tabela)
├── kontakt.html            # Kontakt stranica sa formom
├── StudentFunZone.html     # Student Fun Zone (iframe framework)
├── whiteboard.html         # Interaktivni Whiteboard
├── visionboard.html        # Visual Board (pin board)
├── kanban.html             # Kanban Board
├── bingo.html              # Bingo igra
├── kviz.html               # Web programiranje kviz
├── css/
│   └── izgled.css          # Glavni CSS stylesheet
├── js/
│   └── modal.js            # Zajednička modal logika
└── slike/
    ├── logo-ipi.png
    ├── tecajevi1.png
    ├── tecajevi2.jpg
    ├── tecajevi3.jpg
    ├── srce.jpg
    ├── pluto.png           # Tekstura za Vision Board
    ├── marker.png          # Kursor za Whiteboard
    ├── slika1.png - slika4.png  # Slike za Vision Board
```

---

## ⚙️ Setup projekta

### Preduvjeti
- Samo web browser (Chrome, Firefox, Edge...) - **nije potreban server!**
- Opcionalno: Visual Studio Code + Live Server ekstenzija

### Pokretanje lokalno
1. Preuzmite ili klonirajte repo
2. Otvorite `index.html` u web browseru
   - **ILI** otvorite folder u VS Code → kliknite desno na `index.html` → "Open with Live Server"

### Pokretanje sa Live Server-om (preporučeno)
```bash
# Instalirajte Live Server u VS Code
# Extensions (Ctrl+Shift+X) → traži "Live Server" → Install
# Klik desno na index.html → "Open with Live Server"
```

---

## 🌟 Opis funkcija

### 1. Glavna stranica - O kursevima (`index.html`)
- Informacije o IPI Akademiji i vrstama kurseva
- Navigacioni meni sa dropdown submenijem za Student Fun Zone

### 2. Popis kurseva (`popis.html`)
- Lista svih dostupnih kurseva po kategorijama

### 3. Raspored kurseva (`raspored.html`)
- Tabela sa rasporedom kurseva (datum, sat, učionica, šifra)

### 4. Kontakt (`kontakt.html`)
- Adresa i kontakt informacije
- **Kontakt forma** sa mailto metodom (ime, email, predmet, poruka)

### 5. Student Fun Zone (`StudentFunZone.html`)
- **Framework stranica** koja učitava sve igre unutar sebe koristeći `<iframe>`
- Dropdown submenu sa 5 aktivnosti: Bingo, Kviz, Whiteboard, Visual Board, Kanban Board
- Stranice se ne otvaraju kao zasebni tabovi/prozori

### 6. Interaktivni Whiteboard (`whiteboard.html`)
- Crtanje slobodnom rukom na HTML5 Canvas
- Odabir boje i veličine četke
- Modo crtanja i brisanja
- Snimanje kao PNG i PDF

### 7. Visual Board (`visionboard.html`)
- Dodavanje Post-It bilješki (6 boja)
- Dodavanje citata
- Dodavanje slika (zakačenih na ploču)
- Drag & Drop pozicioniranje elemenata
- Snimanje i učitavanje ploče (localStorage)

### 8. Kanban Board (`kanban.html`)
- Tri kolone: **To Do | In Progress | Done**
- Dodavanje zadataka putem modala
- Drag & Drop premještanje između kolona
- Brisanje zadataka
- Auto-save u localStorage

### 9. Bingo (`bingo.html`)
- 5×5 Bingo ploča sa opisima
- Klik na polje označava ga žutom bojom
- Automatska detekcija BINGO (red, kolona ili dijagonala)

### 10. Kviz (`kviz.html`)
- 10 pitanja iz Web Programiranja
- Vizualni feedback (zeleno/crveno)
- Progress bar
- Prikaz rezultata na kraju

---

## 🔧 Dodatne funkcionalnosti (zahtjev projekta)

### 📄 Snimi kao PDF
Svaka stranica ima dugme **"Snimi kao PDF"** koje koristi `window.print()` za snimanje sadržaja kao PDF.

### ✉️ Pošalji mailom
Svaka stranica ima dugme **"Pošalji mailom"** koje:
1. Otvara **popup modal** sa input poljem za email adresu
2. Nudi dugmiće **"Pošalji"** i **"Poništi"**
3. Koristi **mailto metodu** za slanje

---

## 🎨 Dizajn i stil

- **Boje**: Plava (#1a3a6b) kao primarna, zlatna (#e8a020) kao akcentna
- **Fontovi**: Merriweather (naslovi) + Nunito (tekst) - Google Fonts
- **Layout**: Responzivan dizajn, sticky header, dropdown navigacija
- **Animacije**: Hover efekti, smooth scroll, CSS tranzicije

---

## 🛠️ Tehnologije

| Tehnologija | Upotreba |
|-------------|----------|
| HTML5 | Struktura stranica, Canvas API, drag & drop |
| CSS3 | Flexbox layout, CSS varijable, animacije |
| JavaScript (Vanilla) | DOM manipulacija, event handling, localStorage |
| Google Fonts | Web typography |

---

## 📝 Napomene

- Projekat ne koristi nikakve externe JS frameworks (no jQuery, no React)
- Sve stranice u Student Fun Zone se učitavaju unutar iframe-a na `StudentFunZone.html`
- LocalStorage se koristi za perzistenciju podataka na Kanban i Vision Board
- Mailto metoda zahtijeva instaliran email klijent na korisnikovom računaru

---

## 👨‍💻 Autor

**Adis Salibasic**  
Web Programiranje 2025/2026  
Internacionalna poslovno-informaciona akademija Tuzla  

---


