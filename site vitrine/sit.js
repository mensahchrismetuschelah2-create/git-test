// 1. Réglages (à modifier si besoin)
const NUMERO_WHATSAPP = "2250501984918";
const OFFRES = {
  "1": { nom: "1 masque", prix: "2 000 FCFA" },
  "3": { nom: "3 masques", prix: "5 000 FCFA" }
};

// 2. On retrouve le formulaire
const formulaire = document.getElementById("formulaire");

// 3. Quand le client clique sur "Envoyer"
formulaire.addEventListener("submit", function (event) {
  event.preventDefault(); // la page ne se recharge pas

  const offre = OFFRES[document.getElementById("offre").value];
  const nom = document.getElementById("nom").value.trim();
  const tel = document.getElementById("tel").value.trim();
  const ville = document.getElementById("ville").value.trim();
  const adresse = document.getElementById("adresse").value.trim();

  if (!offre) {
    alert("Veuillez choisir une offre.");
    return;
  }

  if (!nom || !tel || !ville || !adresse) {
    alert("Veuillez remplir tous les champs.");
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

  document.getElementById("lien").href = url;
  document.getElementById("secours").hidden = false;

  window.location.assign(url);
});
