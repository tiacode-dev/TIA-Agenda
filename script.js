
let agenda = JSON.parse(localStorage.getItem("monAgenda")) || [];

let champTitre = document.getElementById("champ-titre");
let champHeure = document.getElementById("champ-heure");
let champJour = document.getElementById("champ-jour");
let champCategorie = document.getElementById("champ-categorie");
let boutonAjouter = document.getElementById("bouton-ajouter");
let grilleSemaine = document.getElementById("grille-semaine");

let jours = ["Lundi", "Mardi", "Mercredi", "Jeudi", "Vendredi", "Samedi", "Dimanche"];

function sauvegarderAgenda() {
    localStorage.setItem("monAgenda", JSON.stringify(agenda));
}

function afficherAgenda() {
    grilleSemaine.innerHTML = "";

    jours.forEach(function(jour) {
        let colonne = document.createElement("div");
        colonne.classList.add("colonne-jour");

        let titreJour = document.createElement("h3");
        titreJour.textContent = jour;
        colonne.appendChild(titreJour);

        let elementsDuJour = agenda.filter(function(element) {
            return element.jour === jour;
        });
        elementsDuJour.sort(function(a, b) {
              return a.heure.localeCompare(b.heure);
        });
        elementsDuJour.forEach(function(element) {
        let elementDiv = document.createElement("div");
        elementDiv.classList.add(element.categorie);

        let texte = document.createElement("span");
        texte.textContent = element.heure + " - " + element.titre;

        let boutonSupprimer = document.createElement("button");
        boutonSupprimer.textContent = "✕";
        boutonSupprimer.addEventListener("click", function() {
        let index = agenda.indexOf(element);
        agenda.splice(index, 1);
        sauvegarderAgenda(); 
        afficherAgenda();
    });

    elementDiv.appendChild(texte);
    elementDiv.appendChild(boutonSupprimer);
    colonne.appendChild(elementDiv);
});

        grilleSemaine.appendChild(colonne);
    });
}

function ajouterElement() {
    let titre = champTitre.value;

    if (titre !== "") {
        agenda.push({
            titre: titre,
            jour: champJour.value,
            heure: champHeure.value,
            categorie: champCategorie.value
        });
        sauvegarderAgenda();

        champTitre.value = "";
        champHeure.value = "";
        afficherAgenda();
    }
}

boutonAjouter.addEventListener("click", ajouterElement);

afficherAgenda();
