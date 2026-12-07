
(function () {
  const DUREE = 1500;        
  const SEUIL_GLISSE = 40;   

  const zone = document.getElementById("galerie-zone");
  if (!zone) return;

  const galerie = zone.querySelector(".gallery");
  const photos = Array.from(galerie.querySelectorAll("img"));
  const barre = zone.querySelector(".galerie-progression i");
  const pointsBloc = zone.querySelector(".galerie-points");
  const reduit = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* Une seule photo : on laisse la galerie normale */
  if (photos.length < 2 || !barre || !pointsBloc) return;

  zone.classList.add("carrousel");
  zone.style.setProperty("--duree", DUREE + "ms");

  let index = 0;
  let minuteur;
  let visible = true;
  let departX = null;

  /* Un petit point cliquable par photo */
  const points = photos.map(function (photo, i) {
    const bouton = document.createElement("button");
    bouton.type = "button";
    bouton.setAttribute("aria-label", "Photo " + (i + 1) + " sur " + photos.length);
    bouton.addEventListener("click", function () {
      afficher(i, i < index ? "arriere" : "avant");
      demarrer();
    });
    pointsBloc.appendChild(bouton);
    return bouton;
  });

  /*  CSS depuis le début*/
  function relancer(element) {
    element.style.animation = "none";
    void element.offsetWidth;
    element.style.animation = "";
  }

  /* Affiche la photo numéro n (sens : "avant" ou "arriere") */
  function afficher(n, sens) {
    const precedente = photos[index];
    index = (n + photos.length) % photos.length;
    zone.dataset.sens = sens || "avant";

    photos.forEach(function (photo, i) {
      photo.classList.toggle("actif", i === index);
      photo.setAttribute("aria-hidden", i === index ? "false" : "true");
    });

    /* La photo qui part glisse de côté */
    if (precedente !== photos[index]) {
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
    if (reduit) return;      
    minuteur = setInterval(function () { afficher(index + 1, "avant"); }, DUREE);
  }

  function arreter() {
    clearInterval(minuteur);
  }

  /*faire changer l'image avec un doigt */
  galerie.addEventListener("pointerdown", function (event) {
    departX = event.clientX;
    arreter();
  });

  galerie.addEventListener("pointerup", function (event) {
    if (departX === null) return;
    const distance = event.clientX - departX;
    departX = null;

    if (distance <= -SEUIL_GLISSE) {
      afficher(index + 1, "avant");       
    } else if (distance >= SEUIL_GLISSE) {
      afficher(index - 1, "arriere");      
    } else {
      afficher(index + 1, "avant"); 
    }
    demarrer();
  });

  galerie.addEventListener("pointercancel", function () {
    departX = null;
    demarrer();
  });

  

  /* arrête l'animation quand  la galerie n'est pas visible */
  document.addEventListener("visibilitychange", function () {
    if (document.hidden) {
      arreter();
    } else if (visible) {
      afficher(index, zone.dataset.sens);
      demarrer();
    }
  });

  afficher(0, "avant");

  /* Le défilement ne tourne que lorsque la galerie est visible à l'écran */
  if ("IntersectionObserver" in window) {
    new IntersectionObserver(function (entrees) {
      visible = entrees[0].isIntersecting;
      if (visible) {
        afficher(index, zone.dataset.sens);
        demarrer();
      } else {
        arreter();
      }
    }, { threshold: 0.4 }).observe(zone);
  } else {
    demarrer();
  }
})();