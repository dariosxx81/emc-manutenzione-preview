/**
 * E.M.C. Manutenzione S.r.l. — Mockup Interactive Logic
 * Alpine.js state (esposto globalmente + alpine:init) + GSAP ScrollTrigger
 */

function createEmcApp() {
  return {
    mobileMenu: false,
    scrolled: false,
    activeSlide: 0,
    slideTimer: null,
    activeStep: 0,
    safetyTab: 'certificazioni',
    portfolioFilter: 'tutti',
    openFaq: 0,
    quoteSubmitted: false,
    quoteError: '',

    heroSlides: [
      {
        num: '01',
        eyebrow: 'DAL 1954 · CATANIA & SUD ITALIA',
        titleMain: 'Impianti & Manutenzione per ',
        titleAccent: 'Carburanti, Gas e Criogenia.',
        subtitle: 'Progettazione, costruzione e collaudo di impianti petroliferi, reti GPL/CNG/LNG, impianti elettrici ATEX e autocisterne nel polo di 4.600 mq a Catania.',
        img: 'assets/img/real-sede-cryo.jpg',
        alt: 'Sede operativa E.M.C. Manutenzione S.r.l. con autocisterna criogenica a Catania'
      },
      {
        num: '02',
        eyebrow: 'CENTRO AUTORIZZATO CRYO SERVICE',
        titleMain: 'Assistenza & Ripristino Vuoto su ',
        titleAccent: 'Impianti Criogenici.',
        subtitle: 'Collaudi complessi su autobotti criogeniche per Ossigeno, Azoto e Argon, revisione pompe criogeniche e valvole di sicurezza.',
        img: 'assets/img/cryogenics-plant.jpg',
        alt: 'Collettori e valvole criogeniche per gas tecnici'
      },
      {
        num: '03',
        eyebrow: 'COSTRUTTORI METRICI & ATEX',
        titleMain: 'Tarature, Prove SDT & ',
        titleAccent: 'Revisioni Autobotti.',
        subtitle: 'Controllo scintillografo, prove di tenuta con azoto e ultrasuoni, impianti elettrici ATEX, verifiche decennali GPL e revisioni periodiche.',
        img: 'assets/img/tanker-workshop.jpg',
        alt: 'Officina revisione e taratura autobotti E.M.C.'
      }
    ],

    workflowSteps: [
      {
        num: '01',
        title: 'Sopralluogo & Diagnosi',
        desc: 'Analisi in sito su impianti carburanti, reti gas, linee criogeniche o flotte autocisterne con rilievo strumentale e verifica conformità.',
        deliverable: 'Relazione tecnica di stato e mappatura criticità'
      },
      {
        num: '02',
        title: 'Progetto & Sicurezza',
        desc: 'Scelta materiali certificati (acciaio, KPS/UPP, componenti ATEX), procedure di bonifica e piano operativo per ridurre i fermi.',
        deliverable: 'Piano operativo certificato e distinta materiali'
      },
      {
        num: '03',
        title: 'Posa & Manutenzione',
        desc: 'Installazione e ripristino eseguiti da tecnici formati dai costruttori, incluse saldature certificate e revisione pompe criogeniche.',
        deliverable: 'Intervento completato a regola d’arte'
      },
      {
        num: '04',
        title: 'Collaudo & Taratura',
        desc: 'Prove di tenuta con azoto e ultrasuoni SDT, scintillografo, taratura metrica e verbali per verifiche triennali, esennali e decennali.',
        deliverable: 'Verbali di collaudo e conformità normativa'
      }
    ],

    certificazioniOptions: [
      'Taratura Metrica (Costruttori Metrici)',
      'Impianti & Conformità ATEX',
      'Verifiche Decennali GPL / Prove SDT',
      'Revisioni Triennali / Esennali Autobotti',
      'Assistenza & Collaudi Cryo Service',
      'Dossier Certificazioni per Gare / Appalti'
    ],

    projects: [
      {
        cat: 'criogenia',
        catLabel: 'Criogenia · Cryo Service',
        title: 'Area Criogenica & Revisione Autocisterne Gas Tecnici',
        desc: 'Centro assistenza autorizzato Cryo Service a Catania per manutenzione pompe criogeniche, collaudi e ripristino del vuoto nell’intercapedine per Ossigeno, Azoto e Argon.',
        tags: 'OSSIGENO · AZOTO · ARGON · VUOTO INTERCAPEDINE',
        img: 'assets/img/real-area-cryo.jpg'
      },
      {
        cat: 'carburanti',
        catLabel: 'Carburanti & Tubazioni',
        title: 'Posa Rete Idrocarburi in Polietilene KPS / UPP',
        desc: 'Realizzazione completa di linee di trasporto idrocarburi a doppia parete con pozzetti stagni e barriera di protezione secondaria per monitoraggio continuo.',
        tags: 'KPS / UPP · DOPPIA PARETE · POSA CERTIFICATA',
        img: 'assets/img/real-tubazioni.jpg'
      },
      {
        cat: 'autobotti',
        catLabel: 'Autobotti & Tarature',
        title: 'Officina Collaudi, Taratura Misuratori & Revisioni GPL',
        desc: 'Assistenza su cisterna e impianto di bordo, verifica metrica dei misuratori, revisione manichette e scadenze periodiche triennali ed esennali.',
        tags: 'COSTRUTTORI METRICI · TRIENNALI · ESENNALI',
        img: 'assets/img/tanker-workshop.jpg'
      },
      {
        cat: 'atex',
        catLabel: 'ATEX & Telecontrollo',
        title: 'Quadri Elettrici ATEX, Messa a Terra & Centraline',
        desc: 'Progettazione e cablaggio impianti tecnologici a servizio di stazioni carburanti, sistemi antincendio, scariche atmosferiche e trattamento acque di piazzale.',
        tags: 'ATEX · ANTINCENDIO · TELECONTROLLO',
        img: 'assets/img/atex-engineering.jpg'
      },
      {
        cat: 'carburanti',
        catLabel: 'Serbatoi & Verifiche',
        title: 'Posa Serbatoi, Scintillografo & Prove Ultrasuoni SDT',
        desc: 'Controllo protezione antiruggine esterna, prove di tenuta con azoto e ultrasuoni, spessimetria, verifiche decennali GPL e bonifiche interne.',
        tags: 'SCINTILLOGRAFO · SDT · BONIFICA SERBATOI',
        img: 'assets/img/real-impianto-serbatoi.jpg'
      },
      {
        cat: 'autobotti',
        catLabel: 'Officina Meccanica',
        title: 'Revisione Pompe, Valvole & Componenti Industriali',
        desc: 'Interventi specialistici su pompe di travaso, componenti idrauliche ed elettroniche con ricambi originali e personale formato dalle case costruttrici.',
        tags: 'POMPE · VALVOLE · DIAGNOSTICA',
        img: 'assets/img/real-officina-pompe.jpg'
      }
    ],

    quoteForm: {
      azienda: '',
      referente: '',
      email: '',
      telefono: '',
      servizio: 'Impianti Carburanti & Depositi',
      localita: 'Catania / Sicilia Orientale',
      urgenza: 'Preventivo programmato',
      certificazioni: [],
      note: ''
    },

    faqs: [
      {
        q: 'In quali aree geografiche operate per interventi su impianti e cisterne?',
        a: 'La sede operativa di oltre 4.600 mq si trova nella Zona Industriale di Catania (Via Filippo Anfuso snc). Operiamo con squadre attrezzate e officina mobile su tutta la Sicilia e il Sud Italia, inclusi ambiti portuali e aeroportuali.'
      },
      {
        q: 'Quali verifiche eseguite su serbatoi carburanti e serbatoi GPL?',
        a: 'Eseguiamo posa nuovi serbatoi con verifica protezione antiruggine tramite scintillografo, prove di tenuta con azoto o ultrasuoni (SDT), verifiche spessimetriche ad ultrasuoni, verifiche decennali GPL, oltre a bonifica, pulizia interna, taglio e rottamazione.'
      },
      {
        q: 'Siete autorizzati per interventi su autocisterne criogeniche?',
        a: 'Sì. Grazie alla collaborazione strategica come Centro Assistenza Autorizzato CRYO SERVICE, interveniamo su autobotti criogeniche per Ossigeno, Azoto e Argon: collaudi complessi, revisione pompe criogeniche, verifica e ripristino del vuoto nell’intercapedine.'
      },
      {
        q: 'Effettuate anche taratura metrica e revisioni periodiche per autobotti?',
        a: 'Sì, operiamo in qualità di costruttori metrici per il controllo e la taratura dei misuratori su impianti e autobotti, gestendo allestimenti, revisione manichette e revisioni periodiche triennali ed esennali.'
      }
    ],

    init() {
      window.addEventListener('scroll', () => {
        this.scrolled = window.scrollY > 24;
      });
      this.startAutoSlide();
    },

    startAutoSlide() {
      if (this.slideTimer) clearInterval(this.slideTimer);
      this.slideTimer = setInterval(() => {
        this.activeSlide = (this.activeSlide + 1) % this.heroSlides.length;
      }, 5000);
    },

    goToSlide(idx) {
      this.activeSlide = idx;
      this.startAutoSlide();
    },

    get filteredProjects() {
      if (this.portfolioFilter === 'tutti') return this.projects;
      return this.projects.filter((p) => p.cat === this.portfolioFilter);
    },

    get progressPercent() {
      return ((this.activeStep + 1) / this.workflowSteps.length) * 100;
    },

    toggleCertificazione(label) {
      const idx = this.quoteForm.certificazioni.indexOf(label);
      if (idx === -1) {
        this.quoteForm.certificazioni.push(label);
      } else {
        this.quoteForm.certificazioni.splice(idx, 1);
      }
    },

    submitQuote() {
      if (!this.quoteForm.azienda.trim() || !this.quoteForm.email.trim()) {
        this.quoteError = 'Inserisci almeno Ragione Sociale ed Email aziendale per inviare la richiesta.';
        return;
      }
      this.quoteError = '';
      this.quoteSubmitted = true;
    }
  };
}

// Esposizione globale immediata + registrazione Alpine
window.emcApp = createEmcApp;
document.addEventListener('alpine:init', () => {
  Alpine.data('emcApp', createEmcApp);
});

/* ==========================================================================
   GSAP + ScrollTrigger Motion Choreography
   ========================================================================== */
document.addEventListener('DOMContentLoaded', () => {
  if (typeof gsap === 'undefined') return;
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reducedMotion) return;

  if (typeof ScrollTrigger !== 'undefined') {
    gsap.registerPlugin(ScrollTrigger);
  }

  // Hero Entrance Timeline
  const heroTl = gsap.timeline({ defaults: { ease: 'power3.out' } });
  heroTl
    .from('.hero-reveal', {
      y: 24,
      opacity: 0,
      duration: 0.72,
      stagger: 0.09,
      clearProps: 'transform,opacity'
    })
    .from('.hero-visual-panel', {
      x: 32,
      opacity: 0,
      duration: 0.85,
      clearProps: 'transform,opacity'
    }, '-=0.5')
    .from('.hero-floating-card', {
      y: 26,
      opacity: 0,
      duration: 0.7,
      clearProps: 'transform,opacity'
    }, '-=0.45');

  // Animated Counters
  document.querySelectorAll('[data-count]').forEach((el) => {
    const target = parseInt(el.dataset.count, 10);
    const suffix = el.dataset.suffix || '';
    const obj = { val: 0 };

    gsap.to(obj, {
      val: target,
      duration: 1.5,
      ease: 'power2.out',
      scrollTrigger: {
        trigger: el,
        start: 'top 90%',
        once: true
      },
      onUpdate: () => {
        el.textContent = Math.round(obj.val).toLocaleString('it-IT') + suffix;
      }
    });
  });

  // Batch Stagger Reveals on Sections
  gsap.utils.toArray('.gsap-stagger-group').forEach((group) => {
    const items = group.querySelectorAll('.gsap-item');
    if (!items.length) return;

    gsap.from(items, {
      y: 22,
      opacity: 0,
      duration: 0.65,
      stagger: 0.07,
      ease: 'power2.out',
      clearProps: 'transform,opacity',
      scrollTrigger: {
        trigger: group,
        start: 'top 86%',
        once: true
      }
    });
  });
});
