

/* 
   DONNeES — Competences avec icônes Font Awesome
 */
const COMPETENCES = [
  { nom: "HTML / CSS",       niveau: 80, icon: "fa-brands fa-html5" },
  { nom: "JavaScript",       niveau: 65, icon: "fa-brands fa-js" },
  { nom: "Langage C",        niveau: 70, icon: "fa-solid fa-c" },
  { nom: "Python",           niveau: 60, icon: "fa-brands fa-python" },
  { nom: "MySQL / SQLite",   niveau: 65, icon: "fa-solid fa-database" },
  { nom: "Linux",            niveau: 55, icon: "fa-brands fa-linux" },
  { nom: "Merise ",     niveau: 60, icon: "fa-solid fa-diagram-project" },
  { nom: "Algorithmique",    niveau: 75, icon: "fa-solid fa-microchip" },
];

/* 
   DICTIONNAIRE DES TOOLTIPS TECHNOLOGIQUES
 */
const TOOLTIPS_TECH = {
  "HTML":          "Langage de structure des pages web",
  "CSS":           "Feuilles de style — mise en forme et animation",
  "JavaScript":    "Langage de script côte client (Vanilla JS)",
  "Python":        "Langage polyvalent, data science et web",
  "Pandas":        "Bibliotheque Python d'analyse de donnees",
  "SQLite":        "Base de donnees legere, sans serveur",
  "MySQL":         "Systeme de gestion de base de donnees relationnelle",
  "Google Colab":  "Environnement Python heberge par Google",
  "Merise":        "Methode de modelisation de bases de donnees",
  "Langage C":     "Langage bas niveau, proche du systeme",
  "Comptabilite":  "Suivi et gestion des operations financieres",
  "Gestion":       "Organisation et pilotage d'activites",
  "Excel":         "Tableur Microsoft pour l'analyse de donnees",
  "Caisse":        "Gestion des encaissements en point de vente",
  "Pedagogie":     "Art de transmettre et adapter les connaissances",
  "Encadrement":   "Accompagnement et suivi d'apprenants",
  "Service client":"Relation, accueil et satisfaction du public",
  "HTML5":         "Derniere version du langage de structure web",
  "CSS3":          "Derniere version des feuilles de style en cascade",
  "Vanilla JS":    "JavaScript pur, sans bibliotheque externe",
  "Font Awesome":  "Bibliotheque d'icônes vectorielles",
};

/* 
   1. MODE SOMBRE / CLAIR — avec sauvegarde localStorage
 */

/**
 * Applique le theme enregistre ou le theme systeme au chargement.
 */
function initialiserTheme() {
  /* Lecture de la preference sauvegardee */
  const themeSauvegarde = localStorage.getItem("cv-theme");

  if (themeSauvegarde === "dark") {
    activerModeSombre(false); /* false = sans transition au chargement */
  } else if (themeSauvegarde === "light") {
    activerModeClair(false);
  } else {
    /* Pas de preference sauvegardee → respecter la preference systeme */
    const prefereNoir = window.matchMedia("(prefers-color-scheme: dark)").matches;
    if (prefereNoir) activerModeSombre(false);
  }
}

/**
 * Active le mode sombre.
 */
function activerModeSombre(avecTransition) {
  if (avecTransition) document.body.classList.add("theme-transition");
  document.body.classList.add("dark-mode");
  mettreAJourIconeTheme(true);
  if (avecTransition) {
    setTimeout(() => document.body.classList.remove("theme-transition"), 350);
  }
}

/**
 * Active le mode clair.
 */
function activerModeClair(avecTransition) {
  if (avecTransition) document.body.classList.add("theme-transition");
  document.body.classList.remove("dark-mode");
  mettreAJourIconeTheme(false);
  if (avecTransition) {
    setTimeout(() => document.body.classList.remove("theme-transition"), 350);
  }
}

/**
 * Met a jour l'icône et l'aria-label du bouton de theme.
 */
function mettreAJourIconeTheme(estSombre) {
  const icone = document.getElementById("theme-icon");
  const bouton = document.getElementById("theme-toggle");
  if (!icone || !bouton) return;

  if (estSombre) {
    /* En mode sombre : proposer de passer au mode clair */
    icone.className = "fa-solid fa-sun";
    bouton.setAttribute("aria-label", "Passer au mode clair");
  } else {
    /* En mode clair : proposer de passer au mode sombre */
    icone.className = "fa-solid fa-moon";
    bouton.setAttribute("aria-label", "Passer au mode sombre");
  }
}

/**
 * Bascule entre les deux themes et sauvegarde le choix.
 */
function basculerTheme() {
  const estActuellementSombre = document.body.classList.contains("dark-mode");

  if (estActuellementSombre) {
    activerModeClair(true);
    /* Sauvegarde dans localStorage */
    localStorage.setItem("cv-theme", "light");
  } else {
    activerModeSombre(true);
    localStorage.setItem("cv-theme", "dark");
  }
}

/* 
   2. MENU HAMBURGER MOBILE
 */

/**
 * Initialise le menu hamburger : ouverture/fermeture et smooth scroll.
 */
function initialiserMenuMobile() {
  const hamburger = document.getElementById("hamburger");
  const navLinks  = document.getElementById("nav-links");
  const iconeHam  = document.getElementById("ham-icon");

  if (!hamburger || !navLinks) return;

  /* Ouverture / fermeture du menu */
  hamburger.addEventListener("click", () => {
    const estOuvert = navLinks.classList.toggle("open");

    /* Mise a jour de l'icône et de l'aria-expanded */
    hamburger.setAttribute("aria-expanded", String(estOuvert));
    iconeHam.className = estOuvert ? "fa-solid fa-xmark" : "fa-solid fa-bars";
  });

  /* Fermeture au clic sur un lien + smooth scroll */
  const liens = navLinks.querySelectorAll("a");
  liens.forEach((lien) => {
    lien.addEventListener("click", (e) => {
      e.preventDefault();
      navLinks.classList.remove("open");
      hamburger.setAttribute("aria-expanded", "false");
      iconeHam.className = "fa-solid fa-bars";

      /* Scroll fluide vers la section cible */
      const cibleId = lien.getAttribute("href");
      const cible   = document.querySelector(cibleId);
      if (cible) {
        cible.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    });
  });

  /* Fermeture si clic en dehors du menu */
  document.addEventListener("click", (e) => {
    const nav = document.getElementById("mobile-nav");
    if (nav && !nav.contains(e.target)) {
      navLinks.classList.remove("open");
      hamburger.setAttribute("aria-expanded", "false");
      iconeHam.className = "fa-solid fa-bars";
    }
  });
}

/* 
   3. GeNeRATION DES BARRES DE COMPeTENCES
 */

/**
 * Cree un element DOM pour une barre de competence.
 */
function creerBarreCompetence(comp) {
  const item = document.createElement("div");
  item.classList.add("skill-item");

  /* En-tête de la barre : nom + pourcentage */
  const header = document.createElement("div");
  header.classList.add("skill-header");

  const nomEl = document.createElement("div");
  nomEl.classList.add("skill-name");
  nomEl.innerHTML = `<i class="${comp.icon}"></i>${comp.nom}`;

  const pctEl = document.createElement("span");
  pctEl.classList.add("skill-pct");
  pctEl.textContent = `${comp.niveau}%`;

  header.appendChild(nomEl);
  header.appendChild(pctEl);

  /* Fond de la barre + remplissage */
  const barFond = document.createElement("div");
  barFond.classList.add("skill-bar");
  /* Accessibilite */
  barFond.setAttribute("role", "progressbar");
  barFond.setAttribute("aria-valuenow", String(comp.niveau));
  barFond.setAttribute("aria-valuemin", "0");
  barFond.setAttribute("aria-valuemax", "100");
  barFond.setAttribute("aria-label", `Niveau en ${comp.nom} : ${comp.niveau}%`);

  const barFill = document.createElement("div");
  barFill.classList.add("skill-fill");
  barFill.style.width = "0%"; /* Demarre a 0, anime par JS */

  barFond.appendChild(barFill);

  /* Assemblage */
  item.appendChild(header);
  item.appendChild(barFond);

  return item;
}

/**
 * Injecte toutes les barres dans le conteneur #skills-list.
 */
function initialiserCompetences() {
  const conteneur = document.getElementById("skills-list");
  if (!conteneur) return;

  /* Vider avant injection (evite les doublons) */
  conteneur.innerHTML = "";

  COMPETENCES.forEach((comp) => {
    conteneur.appendChild(creerBarreCompetence(comp));
  });
}

/* 
   4. ANIMATION DES BARRES AU SCROLL (IntersectionObserver)
 */

/**
 * Lance l'animation de remplissage de toutes les barres avec effet cascade.
 */
function animerBarres() {
  const remplissages = document.querySelectorAll(".skill-fill");

  remplissages.forEach((fill, index) => {
    const barFond = fill.parentElement;
    const niveau  = barFond.getAttribute("aria-valuenow");

    /* Delai progressif pour l'effet cascade */
    setTimeout(() => {
      fill.style.width = `${niveau}%`;
    }, index * 120);
  });
}

/* 
   5. ReVeLATION AU SCROLL — IntersectionObserver
 */

/**
 * Observe les sections .reveal-section et les rend visibles a l'entree
 * dans le viewport. Declenche aussi l'animation des barres.
 */
function initRevealAuScroll() {
  /* Verification support de l'API */
  if (!("IntersectionObserver" in window)) {
    /* Fallback : tout rendre visible immediatement */
    document.querySelectorAll(".reveal-section").forEach((el) => {
      el.classList.add("visible");
    });
    animerBarres();
    return;
  }

  const optionsSection = {
    root:      null,
    threshold: 0.1, /* Declenche a 10% de visibilite */
  };

  const observerSection = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observerSection.unobserve(entry.target); /* Observer une seule fois */
      }
    });
  }, optionsSection);

  document.querySelectorAll(".reveal-section").forEach((section) => {
    observerSection.observe(section);
  });

  /* Observer distinct pour les barres de competences */
  const conteneurCompetences = document.getElementById("skills-list");
  if (conteneurCompetences) {
    const observerCompetences = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            animerBarres();
            observerCompetences.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.2 }
    );
    observerCompetences.observe(conteneurCompetences);
  }
}

/* 
   6. BOUTON RETOUR EN HAUT
 */

/**
 * Affiche le bouton quand l'utilisateur a defile de 300px,
 * et le masque sinon.
 */
function initialiserBoutonTop() {
  const btn = document.getElementById("btn-top");
  if (!btn) return;

  /* Affichage conditionnel au scroll */
  window.addEventListener(
    "scroll",
    () => {
      if (window.scrollY > 300) {
        btn.classList.add("visible");
      } else {
        btn.classList.remove("visible");
      }
    },
    { passive: true }
  );

  /* Remonter en haut au clic */
  btn.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
}

/* 
   7. FORMULAIRE DE CONTACT — Validation côte client (JS pur)
 */

/**
 * Valide le formulaire de contact :
 *  - Champs non vides
 *  - Format e-mail valide
 * Retourne true si tout est valide.
 */
function validerFormulaire() {
  const nom     = document.getElementById("contact-nom");
  const email   = document.getElementById("contact-email");
  const message = document.getElementById("contact-message");

  /* Reinitialiser les erreurs precedentes */
  reinitialiserErreurs([nom, email, message]);

  let estValide = true;

  /* Validation du nom */
  if (!nom.value.trim()) {
    afficherErreurChamp(nom, "error-nom", "Le nom est requis.");
    estValide = false;
  }

  /* Validation de l'e-mail */
  if (!email.value.trim()) {
    afficherErreurChamp(email, "error-email", "L'adresse e-mail est requise.");
    estValide = false;
  } else if (!estEmailValide(email.value.trim())) {
    afficherErreurChamp(email, "error-email", "L'adresse e-mail n'est pas valide.");
    estValide = false;
  }

  /* Validation du message */
  if (!message.value.trim()) {
    afficherErreurChamp(message, "error-message", "Le message est requis.");
    estValide = false;
  } else if (message.value.trim().length < 10) {
    afficherErreurChamp(message, "error-message", "Le message doit contenir au moins 10 caracteres.");
    estValide = false;
  }

  return estValide;
}

/**
 * Verifie le format d'une adresse e-mail via une expression reguliere.
 */
function estEmailValide(email) {
  /* Expression standard RFC 5322 simplifiee */
  const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return regex.test(email);
}

/**
 * Marque un champ comme invalide et affiche un message d'erreur.
 
 */
function afficherErreurChamp(champ, idErreur, message) {
  champ.classList.add("invalid");
  champ.setAttribute("aria-invalid", "true");

  const erreurEl = document.getElementById(idErreur);
  if (erreurEl) erreurEl.textContent = message;
}

/**
 * Reinitialise les styles et messages d'erreur des champs.
 */
function reinitialiserErreurs(champs) {
  const idsErreurs = ["error-nom", "error-email", "error-message"];

  champs.forEach((champ) => {
    champ.classList.remove("invalid");
    champ.removeAttribute("aria-invalid");
  });

  idsErreurs.forEach((id) => {
    const el = document.getElementById(id);
    if (el) el.textContent = "";
  });

  /* Masquer le feedback general */
  const feedback = document.getElementById("form-feedback");
  if (feedback) {
    feedback.className  = "form-feedback";
    feedback.textContent = "";
  }
}

/**
 * Initialise le formulaire de contact.
 */
function initialiserFormulaire() {
  const btnEnvoyer = document.getElementById("btn-envoyer");
  if (!btnEnvoyer) return;

  btnEnvoyer.addEventListener("click", () => {
    const estValide = validerFormulaire();

    const feedback = document.getElementById("form-feedback");

    if (estValide) {
      /* Simulation d'envoi reussi (pas de backend) */
      if (feedback) {
        feedback.className   = "form-feedback success";
        feedback.innerHTML   = '<i class="fa-solid fa-circle-check"></i> Message envoye avec succes ! Je vous repondrai dans les meilleurs delais.';
      }

      /* Reinitialiser les champs */
      document.getElementById("contact-nom").value     = "";
      document.getElementById("contact-email").value   = "";
      document.getElementById("contact-message").value = "";

      /* Faire defiler vers le feedback */
      feedback.scrollIntoView({ behavior: "smooth", block: "center" });

      /* Masquer le feedback apres 6 secondes */
      setTimeout(() => {
        if (feedback) {
          feedback.className   = "form-feedback";
          feedback.textContent = "";
        }
      }, 6000);

    } else {
      /* Afficher un message general d'erreur */
      if (feedback) {
        feedback.className   = "form-feedback error-msg";
        feedback.innerHTML   = '<i class="fa-solid fa-triangle-exclamation"></i> Veuillez corriger les erreurs ci-dessous.';
      }
    }
  });

  /* Nettoyage de l'erreur en temps reel pendant la saisie */
  ["contact-nom", "contact-email", "contact-message"].forEach((id) => {
    const champ = document.getElementById(id);
    if (!champ) return;

    champ.addEventListener("input", () => {
      if (champ.classList.contains("invalid")) {
        champ.classList.remove("invalid");
        champ.removeAttribute("aria-invalid");

        /* Nettoyer le message d'erreur associe */
        const idErreur = `error-${id.replace("contact-", "")}`;
        const erreurEl = document.getElementById(idErreur);
        if (erreurEl) erreurEl.textContent = "";
      }
    });
  });
}

/* 
   8. NAVIGATION ACTIVE AU SCROLL (highlight des liens)
 */

/**
 * Met a jour les liens de navigation pour refleter la section visible.
 */
function initialiserNavActive() {
  const sections = document.querySelectorAll(".cv-section[id]");
  const liensNav = document.querySelectorAll(".desktop-nav a");

  if (!sections.length || !liensNav.length) return;

  const observerNav = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const id = entry.target.getAttribute("id");

          liensNav.forEach((lien) => {
            lien.classList.remove("active");
            if (lien.getAttribute("href") === `#${id}`) {
              lien.classList.add("active");
            }
          });
        }
      });
    },
    {
      threshold:    0.4,
      rootMargin:  "-100px 0px -60% 0px",
    }
  );

  sections.forEach((section) => observerNav.observe(section));
}

/* 
   9. EFFET RIPPLE SUR LES CARTES PROJET
 */

/* Injection du keyframe ripple dans le <head> */
(function injecterKeyframeRipple() {
  const style = document.createElement("style");
  style.textContent = `
    @keyframes rippleExpand {
      to { transform: scale(1); opacity: 0; }
    }
  `;
  document.head.appendChild(style);
})();

/**
 * Cree un cercle d'ondulation au point de clic dans la carte.
 
 */
function creerRipple(e, parent) {
  /* Supprimer l'ancienne ondulation si elle existe */
  const ancienRipple = parent.querySelector(".ripple");
  if (ancienRipple) ancienRipple.remove();

  const rect  = parent.getBoundingClientRect();
  const x     = e.clientX - rect.left;
  const y     = e.clientY - rect.top;
  const rayon = Math.max(rect.width, rect.height);

  const ripple = document.createElement("span");
  ripple.classList.add("ripple");

  /* Positionnement et dimensions */
  Object.assign(ripple.style, {
    position:     "absolute",
    borderRadius: "50%",
    background:   "rgba(108, 63, 197, 0.2)",
    width:        `${rayon * 2}px`,
    height:       `${rayon * 2}px`,
    left:         `${x - rayon}px`,
    top:          `${y - rayon}px`,
    transform:    "scale(0)",
    animation:    "rippleExpand 0.55s ease-out forwards",
    pointerEvents:"none",
  });

  parent.appendChild(ripple);
  ripple.addEventListener("animationend", () => ripple.remove());
}

/**
 * Initialise les interactions sur les cartes projet.
 */
function initialiserCartesProjet() {
  const cartes = document.querySelectorAll(".project-card");

  cartes.forEach((carte) => {
    /* Effet ripple au clic */
    carte.addEventListener("click", (e) => creerRipple(e, carte));

    /* Accessibilite clavier */
    carte.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        carte.style.transform = "scale(0.97)";
        setTimeout(() => {
          carte.style.transform = "";
        }, 150);
      }
    });
  });
}

/* 
   10. TOOLTIPS SUR LES TAGS TECHNOLOGIQUES
 */

/**
 * Cree un seul tooltip reutilisable et l'attache aux tags .tech-tag.
 */
function initialiserTooltips() {
  const tags = document.querySelectorAll(".tech-tag");
  if (!tags.length) return;

  /* Creer un seul element tooltip */
  const tooltip = document.createElement("div");
  tooltip.id = "tooltip-tech";
  Object.assign(tooltip.style, {
    position:       "fixed",
    background:     "var(--primary)",
    color:          "#fff",
    fontSize:       "0.73rem",
    fontFamily:     "'Outfit', sans-serif",
    padding:        "6px 12px",
    borderRadius:   "6px",
    pointerEvents:  "none",
    opacity:        "0",
    transition:     "opacity 0.18s ease",
    zIndex:         "9999",
    maxWidth:       "220px",
    lineHeight:     "1.4",
    boxShadow:      "0 4px 16px rgba(0,0,0,0.2)",
    whiteSpace:     "nowrap",
  });
  document.body.appendChild(tooltip);

  /* Attacher les evenements a chaque tag */
  tags.forEach((tag) => {
    const texte       = tag.textContent.trim();
    const description = TOOLTIPS_TECH[texte];
    if (!description) return;

    tag.addEventListener("mouseenter", (e) => {
      tooltip.textContent = description;
      tooltip.style.opacity = "1";
      positionnerTooltip(e);
    });

    tag.addEventListener("mousemove", positionnerTooltip);

    tag.addEventListener("mouseleave", () => {
      tooltip.style.opacity = "0";
    });
  });

  /**
   * Positionne le tooltip pres du curseur en evitant les bords de l'ecran.
   */
  function positionnerTooltip(e) {
    const decalX = 14;
    const decalY = -38;

    let x = e.clientX + decalX;
    let y = e.clientY + decalY;

    /* Correction si debordement a droite */
    if (x + 220 > window.innerWidth) {
      x = e.clientX - 220 - decalX;
    }
    /* Correction si debordement en haut */
    if (y < 0) {
      y = e.clientY + 16;
    }

    tooltip.style.left = `${x}px`;
    tooltip.style.top  = `${y}px`;
  }
}

/* 
   11. SMOOTH SCROLL pour les liens de navigation desktop
 */

/**
 * Intercepte les clics sur les ancres internes et applique un smooth scroll.
 */
function initialiserSmoothScrollDesktop() {
  const liens = document.querySelectorAll('.desktop-nav a[href^="#"]');

  liens.forEach((lien) => {
    lien.addEventListener("click", (e) => {
      e.preventDefault();
      const cibleId = lien.getAttribute("href");
      const cible   = document.querySelector(cibleId);

      if (cible) {
        cible.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    });
  });
}

/* 
   POINT D'ENTReE PRINCIPAL
   Tout est initialise une fois le DOM completement charge.
 */
document.addEventListener("DOMContentLoaded", () => {

  /* 1. Theme (en premier pour eviter un flash de contenu) */
  initialiserTheme();

  /* 2. Bouton toggle theme */
  const boutonTheme = document.getElementById("theme-toggle");
  if (boutonTheme) {
    boutonTheme.addEventListener("click", basculerTheme);
  }

  /* 3. Menu hamburger mobile */
  initialiserMenuMobile();

  /* 4. Generer les barres de competences dans le DOM */
  initialiserCompetences();

  /* 5. Revelations au scroll + animation barres */
  initRevealAuScroll();

  /* 6. Bouton retour en haut */
  initialiserBoutonTop();

  /* 7. Formulaire de contact avec validation */
  initialiserFormulaire();

  /* 8. Navigation active au scroll */
  initialiserNavActive();

  /* 9. Cartes projet (ripple + clavier) */
  initialiserCartesProjet();

  /* 10. Tooltips sur les tags tech */
  initialiserTooltips();

  /* 11. Smooth scroll sur navigation desktop */
  initialiserSmoothScrollDesktop();

  /*
   * 12. Declenchement initial des barres si la section est deja visible
   *     (pour les utilisateurs qui ne scrollent pas)
   */
  setTimeout(() => {
    const competencesSection = document.getElementById("competences");
    if (competencesSection) {
      const rect     = competencesSection.getBoundingClientRect();
      const estVisible = rect.top < window.innerHeight && rect.bottom > 0;
      if (estVisible) animerBarres();
    }
  }, 800); /* Attendre la fin de l'animation fadeUp */

});
