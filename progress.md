# progress.md — E.M.C. Manutenzione S.r.l.

**Ultimo aggiornamento:** 2026-12-10
**Fase corrente:** Fase 3 aggiornata su GitHub Pages (`dariosxx81/emc-manutenzione-preview`) con fix mobile, `logo-light.png` e icone social.

## Completato
- **Logo Light & Ottimizzazione Peso:** generato `mockup/assets/img/logo-light.png` (`900x200`, 21 KB) da `materiale/logo_3.png` convertendo il testo e gli archi blu in bianco puro `#FFFFFF` su fondo trasparente e mantenendo rosso e giallo del monogramma; ottimizzato anche `mockup/assets/img/logo.png` (42 KB).
- **Menu Laterale Mobile (`.mobile-drawer`):** inserito `logo-light.png`, pulsante di chiusura SVG ad alto contrasto (`44x44`), blocco scroll body (`.menu-open`), `z-index: 9999` e icone social circolari (Facebook, Instagram, LinkedIn, Telefono).
- **Footer & Top Bar Social:** sostituito il box bianco del footer con `logo-light.png` su fondo navy `#081238` e aggiunte le icone social nella prima colonna del footer (e nella top bar desktop).
- **Fix Overflow Orizzontale Mobile (Contact Form & Pagina):** applicato `overflow-x: clip; max-width: 100%;` su `html, body, main, section, footer`, `min-width: 0` su tutti i figli grid (`.quote-grid > *`, `.form-grid-2 > *`, `.cert-pills-grid > *`, ecc.), `overflow-wrap: anywhere` su card/recapiti lunghi, `ellipsis` su `<select>` e wrapping sui pulsanti `.btn-emc`.
- **Hero mobile riordinata (Foto in alto -> Box Cryo Service -> Dettagli & CTA):** su schermi `<= 1024px` la foto `real-sede-cryo.jpg` è posizionata in cima completamente libera senza overlay/scrim, seguita dal box `CRYO SERVICE` al centro (`position: static`) e dai dettagli/CTA Hero sotto.
- **Deploy su GitHub Pages:** aggiornato `https://github.com/dariosxx81/emc-manutenzione-preview` (`main`) con URL live `https://dariosxx81.github.io/emc-manutenzione-preview/`.
- **Nota verifica:** il controllo asset (`18` asset, `0` mancanti) e `node --check` (`exit: 0`) sono passati dopo l'ultima modifica; il test visivo nel browser Chrome DevTools a `390x844` non ha potuto connettersi (`DevToolsActivePort` ENOENT su Chrome host).

## File Principali
- `DESIGN.md`
- `progress.md`
- `PROJECT_ACCESS.md` (locale, ignorato da Git)
- `index.html`
- `mockup/index.html`
- `mockup/assets/css/style.css`
- `mockup/assets/js/app.js`
- `mockup/assets/img/logo.png`
- `mockup/assets/img/logo-light.png`
- `mockup/assets/presentazione-emc.pdf`

## Prossimi Passi (Dopo Approvazione Utente)
- **Fase 4 — Sito PHP Custom Modulare:**
  - Strutturare `includes/` (`head.php`, `header.php`, `footer.php`, `schema.php`) e `data/` (`services.php`, `certifications.php`, `courses.php`, `projects.php`, `faqs.php`).
  - Creare pagine dedicate (`index.php`, `azienda.php`, `servizi.php`, `criogenia.php`, `certificazioni-corsi.php`, `preventivi.php`, `contatti.php`).
  - Implementare endpoint PHP per l'invio sicuro del modulo preventivi B2B (validazione, CSRF token, honeypot anti-spam, invio email a `emcmanutenzione@emcmanutenzione.it`).
