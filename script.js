// LE COMPORTEMENT : afficher une canette, passer à la suivante

let position = 0; // la canette affichée (0 = la première)

const el = function (id) { return document.getElementById(id); };

function afficher() {
  const b = BOISSONS[position];

  // Couleur du halo et des bordures
  document.documentElement.style.setProperty("--couleur", b.couleur);

  // Numéro façon "dex" : #001, #002…
  el("numero").textContent = "#" + String(position + 1).padStart(3, "0");
  el("compteur").textContent = (position + 1) + " / " + BOISSONS.length;
  el("nom").textContent = b.nom;
  el("gout").textContent = b.gout;
  el("infos").innerHTML =
    "<span>" + b.gamme + "</span>" +
    "<span>" + (b.sucre ? "Avec sucre" : "Sans sucre") + "</span>";

  // Ma note
  if (b.note === null) {
    el("note").textContent = "À noter";
    el("note").classList.add("vide");
    el("barre-remplie").style.width = "0";
  } else {
    el("note").innerHTML = b.note + "<small>/10</small>";
    el("note").classList.remove("vide");
    el("barre-remplie").style.width = (b.note * 10) + "%";
  }

  // L'image : si le PNG n'existe pas encore, on montre la canette de remplacement
  const img = el("image");
  img.hidden = false;
  el("canette-vide").hidden = true;
  img.alt = b.nom;
  img.onerror = function () {
    img.hidden = true;
    el("canette-vide").hidden = false;
  };
  img.src = "images/" + b.image;

  // Petite animation d'apparition
  document.querySelectorAll(".details, .canette-zone, .note-zone").forEach(function (bloc) {
    bloc.classList.remove("apparition");
    void bloc.offsetWidth; // relance l'animation
    bloc.classList.add("apparition");
  });
}

function suivante() {
  position = (position + 1) % BOISSONS.length;
  afficher();
}

function precedente() {
  position = (position - 1 + BOISSONS.length) % BOISSONS.length;
  afficher();
}

// Flèches à l'écran
el("suivant").addEventListener("click", suivante);
el("precedent").addEventListener("click", precedente);

// Flèches du clavier
document.addEventListener("keydown", function (e) {
  if (e.key === "ArrowRight") suivante();
  if (e.key === "ArrowLeft") precedente();
});

// Glisser du doigt sur téléphone
let debutX = null;
document.addEventListener("touchstart", function (e) { debutX = e.touches[0].clientX; });
document.addEventListener("touchend", function (e) {
  if (debutX === null) return;
  const ecart = e.changedTouches[0].clientX - debutX;
  if (ecart < -50) suivante();
  if (ecart > 50) precedente();
  debutX = null;
});

afficher();
