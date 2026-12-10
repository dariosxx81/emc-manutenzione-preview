# DESIGN.md — E.M.C. Manutenzione S.r.l.

## 1. Identità di Progetto
- **Azienda:** E.M.C. Manutenzione S.r.l. (attiva dal 1954)
- **Sede Operativa:** Via Filippo Anfuso snc (Blocco Palma 1, 2 – Zona Industriale), 95121 Catania (CT)
- **Sede Legale:** Viale Vittorio Veneto 122, 95127 Catania (CT)
- **Riferimento Template:** Factory360 (#560710) — adattato al settore petrolifero, gas (GPL/CNG/LNG), criogenia e manutenzione industriale B2B.
- **Stack Finale Target:** PHP modulare + Alpine.js 3 + GSAP 3 / ScrollTrigger (CDN) + CSS Custom Properties (`:root`).

---

## 2. Palette Cromatica (estratta da `logo_3.png`)
| Token CSS | Hex | Utilizzo |
| :--- | :--- | :--- |
| `--emc-navy` | `#102880` | Colore primario istituzionale (top bar, titoli principali su sfondo chiaro, icone, link attivi) |
| `--emc-navy-deep` | `#081238` | Superfici dark (Hero overlay, Sezione Divisioni, Footer, bande di contrasto) |
| `--emc-navy-surface` | `#0D1B4C` | Card glassmorphic su dark, pannelli workflow e contatori |
| `--emc-red` | `#F05038` | Accento primario e CTA ad alta conversione (`Richiedi Preventivo`, badge attivi, focus) |
| `--emc-red-hover` | `#D93E27` | Stato hover/active dei pulsanti CTA |
| `--emc-yellow` | `#F8F040` | Highlight tecnico ad alto contrasto su sfondi navy scuri (eyebrow, indicatori, linee attive) |
| `--emc-surface` | `#F8FAFC` | Sfondo chiaro editoriale delle sezioni alternate |
| `--emc-white` | `#FFFFFF` | Card, modali, input e superfici ad alto contrasto |
| `--emc-border` | `#E2E8F0` | Bordi sottili in acciaio freddo (1px) |
| `--emc-ink` | `#0F172A` | Testo principale ad alta leggibilità |
| `--emc-muted` | `#475569` | Testo secondario e didascalie |

---

## 3. Tipografia & Gerarchia
- **Display & Headings:** `Montserrat` (weights `700`, `800`, `900`) — tracking compatto (`-0.025em`) per H1/H2 monumentali; tracking largo (`0.14em`) uppercase per `.text-eyebrow` e badge.
- **Body & UI:** `Inter` (weights `400`, `500`, `600`) — interlinea `1.65` per lettura tecnica fluida.
- **Numeri & Metriche:** `font-variant-numeric: tabular-nums` per contatori animati (`1954`, `4.600 mq`, `1.500 mq`) e indicatori di avanzamento.

---

## 4. Linguaggio Visivo & Componenti (Factory360 + High-End Visual Design)
- **Ritmo Alternato Light/Dark:** Sezioni chiare (`#F8FAFC`) alternate a sezioni profonde (`#081238`) con texture **blueprint grid** e linee **diagonali** tecniche.
- **Card a Doppio Bezel Morbido:** Bordo esterno sottile con padding interno generoso (`p-6` / `p-8`), radius coerente (`16px`–`20px`) e ombra morbida calibrata; su dark, sfondo semi-trasparente `rgba(13, 27, 76, 0.72)` con `backdrop-filter: blur(12px)`.
- **Frame Icone:** Box quadrati arrotondati (`48px`–`56px`, `border-radius: 12px`) con bordo sottile e micro-rotazione/elevazione all'hover.
- **Pulsanti Pill & Micro-interazioni:** Curve `cubic-bezier(0.22, 1, 0.36, 1)`, badge circolare con icona tecnica a destra/sinistra, effetto lift (`translateY(-2px)`).
- **Animazioni GSAP + ScrollTrigger:**
  - Reveal iniziale dell'hero al caricamento (eyebrow, H1, sottotitolo, CTA, badge Cryo Service).
  - Contatori numerici animati allo scroll nella sezione Azienda.
  - Stagger fluido delle card Divisioni, Settori, Punti di Forza e Realizzazioni.
  - Parallax calibrato sull'immagine hero e sul banner video/operatività.
  - Rispetto automatico di `prefers-reduced-motion: reduce`.

---

## 5. Brand Assets
- **Logo Header:** `assets/img/logo.png` (`materiale/logo_3.png`)
- **Favicon & Watermark Footer:** `assets/img/favicon.png` / `assets/img/monogramma.png` (`materiale/monogramma.png`)
- **Brochure Scaricabile:** `assets/presentazione-emc.pdf` (`materiale/PRESENTAZIONE AZIENDALE.pdf`)
