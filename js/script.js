// =========================================================
// CartoDrone — script.js (À ÉCRIRE)
// Un seul script pour toutes les pages : il est chargé partout.
// Chaque partie commence donc par vérifier que ses éléments existent :
// sur les pages où ils sont absents, querySelector renvoie null,
// et null.addEventListener(…) casse tout le reste du script.
//
// Règles du jeu (comme au sprint 1) :
// - const par défaut, let si la valeur change, jamais var ; === plutôt que == ;
// - addEventListener, jamais onclick="…" dans le HTML ;
// - classes plutôt que style : le JS décide QUAND, le CSS décide COMMENT ;
// - textContent plutôt qu'innerHTML pour afficher des données ;
// - noms en français et en camelCase (boutonMenu, afficherResultat) ;
// - des fonctions courtes, commentées : expliquez le POURQUOI ;
// - console propre avant le rendu : 0 erreur, 0 console.log oublié.
//
// Sur pages/recommandation.html, js/donnees.js est chargé AVANT ce fichier :
// les constantes analyseSol et besoinsCultures y sont donc utilisables.
// =========================================================

// ===== MENU =====

document.documentElement.classList.add("jsActif");

const enTete = document.getElementById("enTete");
const boutonMenu = document.getElementById("boutonMenu");
const voileMenu = document.getElementById("voileMenu");

function basculerMenu() {
    const ouvert = enTete.classList.toggle("ouvert");
    voileMenu.classList.toggle("ouvert");
    boutonMenu.textContent = ouvert ? "Fermer" : "Menu";
    boutonMenu.setAttribute("aria-expanded", ouvert);
}

if (boutonMenu) {
    boutonMenu.addEventListener("click", basculerMenu);
    voileMenu.addEventListener("click", basculerMenu);
}

const observateur = new IntersectionObserver(function (entrees) {
    entrees.forEach(function (entree) {
        if (entree.isIntersecting) {
            entree.target.classList.add("visible");
            observateur.unobserve(entree.target);
        }
    });
}, { threshold: 0.15 });

document.querySelectorAll(".apparait").forEach(function (bloc) {
    observateur.observe(bloc);
});

const boutonHaut = document.getElementById("boutonHaut");

if (boutonHaut) {
    boutonHaut.addEventListener("click", function () {
        window.scrollTo({ top: 0, behavior: "smooth" });
    });
}

const surfaceParcelle = document.getElementById("surfaceParcelle");

if (surfaceParcelle) {
    surfaceParcelle.textContent = analyseSol.surfaceHa;
}

document.querySelectorAll("[data-champ]").forEach(function (cellule) {
    cellule.textContent = analyseSol[cellule.dataset.champ];
});

const listeCultures = document.getElementById("listeCultures");

if (listeCultures) {
    const panneauResultat = document.getElementById("panneauResultat");
    const resultatNom = document.getElementById("resultatNom");
    const resultatLatin = document.getElementById("resultatLatin");
    const resultatVerdict = document.getElementById("resultatVerdict");
    const resultatRaisons = document.getElementById("resultatRaisons");
    const resultatNote = document.getElementById("resultatNote");
    const lignesApports = document.querySelectorAll("[data-element]");

    function calculerApports(culture) {
        const masseTerre = 10000 * (analyseSol.profondeurCm / 100) * analyseSol.densiteApparente * 1000;

        return {
            azote: Math.max(0, culture.azote - analyseSol.azote),
            phosphore: Math.max(0, culture.phosphore - analyseSol.phosphore),
            potassium: Math.max(0, culture.potassium - analyseSol.potassium),
            matiereOrganique: Math.max(0, culture.matiereOrganiqueMin - analyseSol.matiereOrganique) / 100 * masseTerre
        };
    }

    function afficherResultat(culture) {
        const apports = calculerApports(culture);
        let apportNecessaire = false;
        let raisons = "";

        lignesApports.forEach(function (ligne) {
            const quantite = apports[ligne.dataset.element];
            if (quantite > 0) {
                apportNecessaire = true;
            }
            ligne.querySelector(".valeurHectare").textContent = Math.round(quantite) + " kg";
            ligne.querySelector(".valeurParcelle").textContent = Math.round(quantite * analyseSol.surfaceHa) + " kg";
        });

        if (analyseSol.ph < culture.phMin || analyseSol.ph > culture.phMax) {
            raisons += "Le pH du sol n'est pas adapté. ";
        }

        if (!culture.textures.includes(analyseSol.texture)) {
            raisons += "La texture du sol n'est pas adaptée.";
        }

        resultatNom.textContent = culture.nom;
        resultatLatin.textContent = culture.nomScientifique;
        resultatNote.textContent = "Source : " + culture.source;
        resultatRaisons.textContent = raisons;
        resultatVerdict.className = "resultatVerdict";

        if (raisons !== "") {
            resultatVerdict.textContent = "Culture déconseillée";
            resultatVerdict.classList.add("verdictNon");
        } else if (apportNecessaire) {
            resultatVerdict.textContent = "Possible avec apports";
            resultatVerdict.classList.add("verdictAvecApports");
        } else {
            resultatVerdict.textContent = "Possible sans apports";
        }

        panneauResultat.classList.remove("cache");
    }

    besoinsCultures.forEach(function (culture) {
        const bouton = document.createElement("button");
        const image = document.createElement("span");
        const nom = document.createElement("span");

        bouton.type = "button";
        bouton.className = "culture";
        image.className = "cultureImage " + culture.id;
        nom.className = "cultureNom";
        nom.textContent = culture.nom;
        bouton.appendChild(image);
        bouton.appendChild(nom);

        bouton.addEventListener("click", function () {
            listeCultures.querySelectorAll(".culture").forEach(function (autre) {
                autre.classList.remove("choisie");
            });
            bouton.classList.add("choisie");
            afficherResultat(culture);
        });

        listeCultures.appendChild(bouton);
    });

    listeCultures.firstElementChild.click();
}

const formulaireContact = document.getElementById("formulaireContact");

if (formulaireContact) {
    const champCulture = document.getElementById("culture");

    besoinsCultures.forEach(function (culture) {
        const option = document.createElement("option");
        option.value = culture.id;
        option.textContent = culture.nom;
        champCulture.appendChild(option);
    });

    formulaireContact.addEventListener("submit", function (evenement) {
        evenement.preventDefault();
        const nom = document.getElementById("nom").value;
        document.getElementById("texteConfirmation").textContent = "Merci " + nom + ", votre message est prêt à être envoyé.";
        formulaireContact.classList.add("cache");
        document.getElementById("confirmationContact").classList.remove("cache");
    });
}

// ===== OUTIL DE RECOMMANDATION (pages/recommandation.html) =====


// ===== FORMULAIRE DE CONTACT (pages/contact.html) =====
