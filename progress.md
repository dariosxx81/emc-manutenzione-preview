# progress.md — E.M.C. Manutenzione S.r.l.

**Ultimo aggiornamento:** 2026-12-10
**Fase corrente:** Fase 3 completata e pubblicata online su GitHub Pages (`dariosxx81/emc-manutenzione-preview`).

## Completato
- **Fix definitivo Alpine.js:** spostato `assets/js/app.js` prima del CDN Alpine.js ed esposto `window.emcApp` globalmente (`createEmcApp`). Verificata l'assenza di errori console e il corretto rendering di tutte le sezioni dinamiche (`x-for`, `x-if`, tab e filtri).
- **Hero con divisione diagonale a metà (50/50):** pannello sinistro navy profondo `#081238` + griglia blueprint, pannello destro tagliato in diagonale (`clip-path`) con bordo accento rosso/giallo, foto reale della sede (`real-sede-cryo.jpg`) e card flottante `CRYO SERVICE`.
- **Marquee Partner con loghi grafici SVG a scorrimento:** loghi vettoriali dedicati per ExxonMobil, Kuwait Q8, ERG, Tamoil, IP Italiana Petroli, LUKOIL, SEPA e CRYO SERVICE.
- **6 Card Divisioni Operative con foto dedicata:** ciascuna card nella sezione *Servizi tecnici completi, dalla posa al collaudo* dispone di una foto reale o generata ad alta definizione (`real-piazzale-gpl.jpg`, `real-erogatori.jpg`, `real-impianto-serbatoi.jpg`, `atex-engineering.jpg`, `cryogenics-plant.jpg`, `tanker-workshop.jpg`).
- **Modulo Preventivo B2B potenziato:** aggiunti 6 checkbox/pill interattivi per richiedere esplicitamente **Certificazioni, Abilitazioni & Verifiche** (*Taratura Metrica*, *Conformità ATEX*, *Verifiche Decennali GPL / SDT*, *Revisioni Triennali / Esennali*, *Collaudi Cryo Service*, *Dossier Gare/Appalti*).
- **Deploy su GitHub Pages:**
  - Creato repository pubblico `https://github.com/dariosxx81/emc-manutenzione-preview` (`main`).
  - Aggiunto `index.html` di redirect verso `mockup/` e `.gitignore` (esclude `materiale/` e `PROJECT_ACCESS.md`).
  - Attivato GitHub Pages: `https://dariosxx81.github.io/emc-manutenzione-preview/` e `https://dariosxx81.github.io/emc-manutenzione-preview/mockup/`.

## File Principali
- `DESIGN.md`
- `progress.md`
- `PROJECT_ACCESS.md` (locale, ignorato da Git)
- `index.html`
- `mockup/index.html`
- `mockup/assets/css/style.css`
- `mockup/assets/js/app.js`
- `mockup/assets/presentazione-emc.pdf`
- `mockup/assets/img/*`

## Prossimi Passi (Dopo Approvazione Utente)
- **Fase 4 — Sito PHP Custom Modulare:**
  - Strutturare `includes/` (`head.php`, `header.php`, `footer.php`, `schema.php`) e `data/` (`services.php`, `certifications.php`, `courses.php`, `projects.php`, `faqs.php`).
  - Creare pagine dedicate (`index.php`, `azienda.php`, `servizi.php`, `criogenia.php`, `certificazioni-corsi.php`, `preventivi.php`, `contatti.php`).
  - Implementare endpoint PHP per l'invio sicuro del modulo preventivi B2B (validazione, CSRF token, honeypot anti-spam, invio email a `emcmanutenzione@emcmanutenzione.it`).
