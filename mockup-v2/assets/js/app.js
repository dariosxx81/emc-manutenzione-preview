/**
 * E.M.C. Manutenzione S.r.l. — Mockup V2 (PetroLink Style)
 * Alpine.js state + GSAP ScrollTrigger
 */

function createPetroEmcApp() {
  return {
    mobileMenu: false,
    activeSlide: 0,
    slideTimer: null,
    portfolioFilter: 'tutti',
    openFaq: 0,
    quoteSubmitted: false,
    quoteError: '',

    init() {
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

    heroSlides: [
      {
        num: '01',
        eyebrow: 'DAL 1954 · CATANIA & SUD ITALIA',
        title: 'Ingegneria per Carburanti, Gas e Criogenia.',
        desc: 'Progettiamo, costruiamo e collaudiamo impianti petroliferi, reti GPL/CNG/LNG, impianti elettrici ATEX e autocisterne nel nostro polo di 4.600 mq a Catania.',
        img: '../mockup/assets/img/tanker-workshop.jpg',
        alt: 'Officina moderna E.M.C. Manutenzione per collaudo e taratura autobotti'
      },
      {
        num: '02',
        eyebrow: 'CENTRO AUTORIZZATO CRYO SERVICE',
        title: 'Assistenza & Vuoto su Impianti Criogenici.',
        desc: 'Collaudi complessi su autobotti criogeniche per Ossigeno, Azoto e Argon, revisione pompe criogeniche e ripristino del vuoto nell’intercapedine.',
        img: '../mockup/assets/img/cryogenics-plant.jpg',
        alt: 'Collettori e valvole criogeniche per gas tecnici'
      },
      {
        num: '03',
        eyebrow: 'COSTRUTTORI METRICI & ATEX',
        title: 'Tarature, Verifiche SDT e Impianti ATEX.',
        desc: 'Controllo scintillografo, prove di tenuta con azoto e ultrasuoni, impianti elettrici ATEX, verifiche decennali GPL e revisioni triennali ed esennali.',
        img: '../mockup/assets/img/atex-engineering.jpg',
        alt: 'Tecnico qualificato E.M.C. su quadri elettrici ATEX'
      }
    ],

    services: [
      {
        title: 'Impianti Carburanti & Depositi',
        desc: 'Costruzione e manutenzione integrale di impianti stradali, depositi petroliferi, stazioni GPL/CNG/LNG, bonifica e taglio serbatoi.',
        highlight: false,
        icon: 'fuel'
      },
      {
        title: 'Gas Criogenici · Cryo Service',
        desc: 'Centro assistenza autorizzato per autobotti Ossigeno, Azoto e Argon: collaudi, revisione pompe criogeniche e ripristino vuoto.',
        highlight: true,
        icon: 'cryo'
      },
      {
        title: 'Tubazioni KPS / UPP & Acciaio',
        desc: 'Posa certificata in acciaio elettrosaldato, zincato e polietilene conduttivo a doppia parete con barriera secondaria.',
        highlight: false,
        icon: 'pipe'
      },
      {
        title: 'Serbatoi, Prove SDT & Scintillografo',
        desc: 'Posa nuovi serbatoi, controllo antiruggine, prove di tenuta con azoto/ultrasuoni, spessimetria e verifiche decennali GPL.',
        highlight: false,
        icon: 'shield'
      },
      {
        title: 'Impianti ATEX & Taratura Metrica',
        desc: 'Impianti elettrici ATEX, messa a terra, antincendio acqua/CO₂, trattamento acque di piazzale e costruttori metrici.',
        highlight: false,
        icon: 'bolt'
      },
      {
        title: 'Autobotti & Corsi Tecnici B2B',
        desc: 'Allestimenti, taratura misuratori, manichette, revisioni triennali/esennali e formazione operatori per impianti e zone ATEX.',
        highlight: false,
        icon: 'truck'
      }
    ],

    projects: [
      {
        cat: 'criogenia',
        title: 'Area Criogenica · Partner Cryo Service',
        sub: 'Catania · Ossigeno, Azoto, Argon & Vuoto',
        img: '../mockup/assets/img/real-area-cryo.jpg'
      },
      {
        cat: 'carburanti',
        title: 'Posa Tubazioni Idrocarburi KPS / UPP',
        sub: 'Sud Italia · Doppia parete & pozzetti stagni',
        img: '../mockup/assets/img/real-tubazioni.jpg'
      },
      {
        cat: 'autobotti',
        title: 'Collaudi, Tarature & Revisioni Autobotti',
        sub: 'Officina Catania · Triennali, Esennali & Metrici',
        img: '../mockup/assets/img/tanker-workshop.jpg'
      },
      {
        cat: 'atex',
        title: 'Impianti Elettrici ATEX & Telecontrollo',
        sub: 'Stazioni & Depositi · Sicurezza & Antincendio',
        img: '../mockup/assets/img/atex-engineering.jpg'
      },
      {
        cat: 'carburanti',
        title: 'Serbatoi, Scintillografo & Prove SDT',
        sub: 'Verifiche Decennali GPL · Bonifiche & Taglio',
        img: '../mockup/assets/img/real-impianto-serbatoi.jpg'
      },
      {
        cat: 'autobotti',
        title: 'Revisione Pompe & Valvole Industriali',
        sub: 'Ricambi originali · Tecnici formati OEM',
        img: '../mockup/assets/img/real-officina-pompe.jpg'
      }
    ],

    certificazioniOptions: [
      'Taratura Metrica (Costruttori Metrici)',
      'Impianti & Conformità ATEX',
      'Verifiche Decennali GPL / Prove SDT',
      'Revisioni Triennali / Esennali Autobotti',
      'Assistenza & Collaudi Cryo Service',
      'Corsi & Formazione Operatori'
    ],

    quoteForm: {
      azienda: '',
      referente: '',
      email: '',
      telefono: '',
      servizio: 'Impianti Carburanti & Depositi',
      localita: 'Catania / Sicilia',
      certificazioni: [],
      note: ''
    },

    faqs: [
      {
        q: 'In quali aree geografiche operate per impianti e autocisterne?',
        a: 'La nostra sede operativa di oltre 4.600 mq si trova nella Zona Industriale di Catania (Via Filippo Anfuso snc). Operiamo in tutta la Sicilia e il Sud Italia, inclusi contesti portuali e aeroportuali.'
      },
      {
        q: 'Quali verifiche eseguite su serbatoi carburanti e GPL?',
        a: 'Eseguiamo posa nuovi serbatoi con controllo scintillografo, prove di tenuta con azoto o ultrasuoni (SDT), spessimetria, verifiche decennali GPL, oltre a bonifica, pulizia interna, taglio e rottamazione.'
      },
      {
        q: 'Intervenite su autocisterne criogeniche e pompe criogeniche?',
        a: 'Sì. In qualità di Centro Assistenza Autorizzato CRYO SERVICE eseguiamo collaudi complessi, revisione pompe criogeniche, verifica e ripristino del vuoto nell’intercapedine per Ossigeno, Azoto e Argon.'
      },
      {
        q: 'Fornite anche taratura metrica e corsi tecnici per il personale?',
        a: 'Sì. Operiamo come costruttori metrici per il controllo e la taratura dei misuratori su impianti e autobotti e organizziamo sessioni di formazione per operatori su zone ATEX, erogatori e movimentazione gas.'
      }
    ],

    get filteredProjects() {
      if (this.portfolioFilter === 'tutti') return this.projects;
      return this.projects.filter((p) => p.cat === this.portfolioFilter);
    },

    toggleCert(label) {
      const idx = this.quoteForm.certificazioni.indexOf(label);
      if (idx === -1) this.quoteForm.certificazioni.push(label);
      else this.quoteForm.certificazioni.splice(idx, 1);
    },

    submitQuote() {
      if (!this.quoteForm.azienda.trim() || !this.quoteForm.email.trim()) {
        this.quoteError = 'Inserisci Ragione Sociale ed Email aziendale.';
        return;
      }
      this.quoteError = '';
      this.quoteSubmitted = true;
    }
  };
}

window.petroEmcApp = createPetroEmcApp;
document.addEventListener('alpine:init', () => {
  Alpine.data('petroEmcApp', createPetroEmcApp);
});

document.addEventListener('DOMContentLoaded', () => {
  if (typeof gsap === 'undefined') return;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  if (typeof ScrollTrigger !== 'undefined') gsap.registerPlugin(ScrollTrigger);

  gsap.from('.pl-hero-reveal', {
    y: 22,
    opacity: 0,
    duration: 0.7,
    stagger: 0.08,
    ease: 'power3.out',
    clearProps: 'transform,opacity'
  });

  gsap.utils.toArray('.pl-reveal-group').forEach((group) => {
    const items = group.querySelectorAll('.pl-reveal-item');
    if (!items.length) return;
    gsap.from(items, {
      y: 20,
      opacity: 0,
      duration: 0.65,
      stagger: 0.07,
      ease: 'power2.out',
      clearProps: 'transform,opacity',
      scrollTrigger: { trigger: group, start: 'top 86%', once: true }
    });
  });
});
