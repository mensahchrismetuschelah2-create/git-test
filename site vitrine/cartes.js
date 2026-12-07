
/* Pour ajouter une carte : copie un bloc <div class="carte"> dans index.html. */

(function () {
  const DUREE = 1500; 

  const zone = document.getElementById("pourquoi-zone");
  if (!zone) return;

  const cartes = Array.from(zone.querySelectorAll(".carte"));
  const barre = zone.querySelector(".carte-progression i");
  const pointsBloc = zone.querySelector(".carte-points");
  const reduit = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (reduit || cartes.length < 2 || !barre || !pointsBloc) return;

  zone.classList.add("carrousel");
  zone.style.setProperty("--duree", DUREE + "ms");

  let index = 0;
  let minuteur;
  let visible = true;

  /* Un petit point cliquable par carte*/
  const points = cartes.map(function (carte, i) {
    const bouton = document.createElement("button");
    bouton.type = "button";
    bouton.setAttribute("aria-label", "Carte " + (i + 1) + " sur " + cartes.length);
    bouton.addEventListener("click", function () {
      afficher(i);
      demarrer();
    });
    pointsBloc.appendChild(bouton);
    return bouton;
  });

  /* Relance le CSS depuis le début */
  function relancer(element) {
    element.style.animation = "none";
    void element.offsetWidth;
    element.style.animation = "";
  }

 
  function afficher(n) {
    const precedente = cartes[index];
    index = (n + cartes.length) % cartes.length;

    cartes.forEach(function (carte, i) {
      carte.classList.toggle("actif", i === index);
      carte.setAttribute("aria-hidden", i === index ? "false" : "true");
    });

    
    if (precedente !== cartes[index]) {
      precedente.classList.add("sortie");
      setTimeout(function () { precedente.classList.remove("sortie"); }, 700);
    }

    points.forEach(function (point, i) {
      point.classList.toggle("actif", i === index);
    });
    relancer(barre);
  }

  function demarrer() {
    clearInterval(minuteur);
    minuteur = setInterval(function () { afficher(index + 1); }, DUREE);
  }

  function arreter() {
    clearInterval(minuteur);
  }

  /* un doigt apr toucher peut changer la photo*/
  zone.querySelector(".pourquoi").addEventListener("click", function () {
    afficher(index + 1);
    demarrer();
  });

  
  document.addEventListener("visibilitychange", function () {
    if (document.hidden) {
      arreter();
    } else if (visible) {
      afficher(index);
      demarrer();
    }
  });

  afficher(0);

  /*lorsque la section est visible à l'écran*/
  if ("IntersectionObserver" in window) {
    new IntersectionObserver(function (entrees) {
      visible = entrees[0].isIntersecting;
      if (visible) {
        afficher(index);
        demarrer();
      } else {
        arreter();
      }
    }, { threshold: 0.4 }).observe(zone);
  } else {
    demarrer();
  }
})();