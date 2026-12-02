// Animation du haut de page : le mot du titre et la photo changent ensemble.
// Pour ajouter une diapositive : ajoute une balise <img data-mot="..."> dans la carte (acceuil.html).

const DUREE = 3500; // temps d'affichage de chaque diapositive, en millisecondes

const telephone = document.getElementById("telephone");
if (telephone) {
  const motTexte = document.querySelector(".mot-texte");
  const trait = document.querySelector(".mot-trait");
  const photos = telephone.querySelectorAll("img");
  const barre = telephone.querySelector(".progression i");
  const reduit = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (motTexte && trait && barre && photos.length > 0) {
    let index = 0;
    let minuteur;

    telephone.style.setProperty("--duree", DUREE + "ms");

    function relancer(element) {
      element.style.animation = "none";
      void element.offsetWidth;
      element.style.animation = "";
    }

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

    function afficher(n) {
      index = (n + photos.length) % photos.length;
      photos.forEach(function (photo, i) {
        photo.classList.toggle("actif", i === index);
      });
      ecrireMot(photos[index].dataset.mot || "");
      relancer(barre);
    }

    function demarrer() {
      clearInterval(minuteur);
      minuteur = setInterval(function () { afficher(index + 1); }, DUREE);
    }

    telephone.addEventListener("click", function () {
      afficher(index + 1);
      if (!reduit) demarrer();
    });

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
  }
}


// 1. Réglages (à modifier si besoin)
const NUMERO_WHATSAPP = "2250142077279";
const OFFRES = {
  "1": { nom: "1 masque", prix: "2 000 FCFA" },
  "3": { nom: "3 masques", prix: "5 000 FCFA" }
};

// 2. On retrouve le formulaire
const formulaire = document.getElementById("formulaire");

if (formulaire) {
  const selectOffre = document.getElementById("offre");
  const lien = document.getElementById("lien");
  const secours = document.getElementById("secours");
  const offreUrl = new URLSearchParams(window.location.search).get("offre");

  if (selectOffre && lien && secours) {
    if (offreUrl && Object.prototype.hasOwnProperty.call(OFFRES, offreUrl)) {
      selectOffre.value = offreUrl;
    }

    secours.hidden = true;

    formulaire.addEventListener("submit", function (event) {
      event.preventDefault();

      const offre = OFFRES[selectOffre.value];
      const nom = document.getElementById("nom").value.trim();
      const tel = document.getElementById("tel").value.trim();
      const ville = document.getElementById("ville").value.trim();
      const adresse = document.getElementById("adresse").value.trim();

      if (!offre || !nom || !tel || !ville || !adresse) {
        alert("Veuillez vérifier les informations du formulaire.");
        return;
      }

      const message =
        "Bonjour, je souhaite commander le masque peeling APPTI.\n\n" +
        "Offre : " + offre.nom + " (" + offre.prix + ")\n" +
        "Nom : " + nom + "\n" +
        "Téléphone : " + tel + "\n" +
        "Ville : " + ville + "\n" +
        "Livraison : " + adresse;

      const numero = NUMERO_WHATSAPP.replace(/\D/g, "");
      const url = "https://wa.me/" + numero + "?text=" + encodeURIComponent(message);
      lien.href = url;
      secours.hidden = false;

      window.location.assign(url);
    });
  }
}
