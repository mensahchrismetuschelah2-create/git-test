// Animation du haut de page : le mot du titre et la photo changent ensemble.
// Pour ajouter une diapositive : ajoute une balise <img data-mot="..."> dans la carte (acceuil.html).

const DUREE = 3500; // temps d'affichage de chaque diapositive, en millisecondes

const motTexte  = document.querySelector(".mot-texte");
const trait     = document.querySelector(".mot-trait");
const telephone = document.getElementById("telephone");
const photos    = telephone.querySelectorAll("img");
const barre     = telephone.querySelector(".progression i");
const reduit    = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

let index = 0;
let minuteur;

telephone.style.setProperty("--duree", DUREE + "ms");

// Relance une animation CSS depuis le début
function relancer(element) {
  element.style.animation = "none";
  void element.offsetWidth;
  element.style.animation = "";
}

// Écrit le mot lettre par lettre (chaque lettre a sa propre animation)
function ecrireMot(mot) {
  motTexte.textContent = "";
  [...mot].forEach(function (lettre, i) {
    const span = document.createElement("span");
    span.className = "lettre";
    span.textContent = lettre;
    span.style.setProperty("--i", i);
    span.style.setProperty("--p", Math.round((i / Math.max(mot.length - 1, 1)) * 45));
    motTexte.appendChild(span);
  });
  relancer(trait);
}

// Affiche la diapositive numéro n
function afficher(n) {
  index = (n + photos.length) % photos.length;
  photos.forEach(function (photo, i) {
    photo.classList.toggle("actif", i === index);
  });
  ecrireMot(photos[index].dataset.mot);
  relancer(barre);
}

function demarrer() {
  clearInterval(minuteur);
  minuteur = setInterval(function () { afficher(index + 1); }, DUREE);
}

// Un clic (ou un toucher) sur la carte passe à la suivante
telephone.addEventListener("click", function () {
  afficher(index + 1);
  if (!reduit) demarrer();
});

// On met en pause quand l'onglet n'est pas visible
document.addEventListener("visibilitychange", function () {
  if (reduit) return;
  if (document.hidden) {
    clearInterval(minuteur);
  } else {
    afficher(index);
    demarrer();
  }
});

if (!reduit) {
  afficher(0);
  demarrer();
}