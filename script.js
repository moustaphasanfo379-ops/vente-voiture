// ===== Données : les 4 voitures en vente =====
const VOITURES = [
    { id: 1, marque: "Toyota",   modele: "Corolla Cross", annee: 2022, prix: 14500000, km: 28000, carburant: "Hybride",  type: "SUV",      couleur: "#c0392b" },
    { id: 2, marque: "Hyundai",  modele: "Tucson",        annee: 2021, prix: 16800000, km: 41000, carburant: "Essence",  type: "SUV",      couleur: "#2c3e50" },
    { id: 3, marque: "Peugeot",  modele: "208",           annee: 2023, prix: 9800000,  km: 12000, carburant: "Essence",  type: "Citadine", couleur: "#2980b9" },
    { id: 4, marque: "Mercedes", modele: "Classe C",      annee: 2020, prix: 24500000, km: 55000, carburant: "Diesel",   type: "Berline",  couleur: "#7f8c8d" }
];

// ===== Illustration de voiture (SVG, aucune image à télécharger) =====
function dessinerVoiture(couleur) {
    return `
    <svg viewBox="0 0 320 170" role="img" aria-label="Illustration de voiture">
        <rect width="320" height="170" fill="#e8eef5"/>
        <ellipse cx="160" cy="146" rx="125" ry="9" fill="rgba(0,0,0,.15)"/>
        <path d="M30 118 L38 92 Q42 84 54 82 L100 78 L124 52 Q130 46 140 46 L204 46 Q214 46 220 54 L242 80 L278 86 Q292 90 292 104 L292 118 Z" fill="${couleur}"/>
        <path d="M112 78 L132 56 L158 56 L158 78 Z" fill="#cfe8f7"/>
        <path d="M166 78 L166 56 L200 56 L218 78 Z" fill="#cfe8f7"/>
        <rect x="30" y="112" width="262" height="8" rx="3" fill="rgba(0,0,0,.25)"/>
        <circle cx="82" cy="120" r="24" fill="#222"/><circle cx="82" cy="120" r="11" fill="#bbb"/>
        <circle cx="240" cy="120" r="24" fill="#222"/><circle cx="240" cy="120" r="11" fill="#bbb"/>
        <rect x="282" y="94" width="12" height="9" rx="2" fill="#ffe08a"/>
    </svg>`;
}

// ===== Utilitaires =====
function formaterPrix(prix) {
    return prix.toLocaleString("fr-FR") + " FCFA";
}

function creerCarte(v) {
    return `
    <article class="carte">
        ${dessinerVoiture(v.couleur)}
        <div class="carte-corps">
            <h3>${v.marque} ${v.modele}</h3>
            <p class="carte-infos">${v.annee} · ${v.km.toLocaleString("fr-FR")} km · ${v.carburant} · ${v.type}</p>
            <p class="prix">${formaterPrix(v.prix)}</p>
            <button class="bouton btn-reserver" data-id="${v.id}">Réserver</button>
        </div>
    </article>`;
}

function afficherVoitures(conteneur, liste) {
    conteneur.innerHTML = liste.map(creerCarte).join("");
}

function afficherMessage(texte) {
    const toast = document.createElement("div");
    toast.className = "toast";
    toast.textContent = texte;
    document.body.appendChild(toast);
    setTimeout(() => toast.remove(), 3000);
}

// ===== Page d'accueil : voitures vedettes =====
function initialiserAccueil() {
    const vedettes = document.getElementById("vedettes");
    if (!vedettes) return;
    const limite = parseInt(vedettes.dataset.limite, 10) || VOITURES.length;
    afficherVoitures(vedettes, VOITURES.slice(0, limite));
}

// ===== Page catalogue : filtre par marque + tri par prix =====
function initialiserCatalogue() {
    const catalogue = document.getElementById("catalogue");
    if (!catalogue) return;

    const filtreMarque = document.getElementById("filtre-marque");
    const tri = document.getElementById("tri");
    const compteur = document.getElementById("compteur");

    VOITURES.forEach(v => {
        const option = document.createElement("option");
        option.value = v.marque;
        option.textContent = v.marque;
        filtreMarque.appendChild(option);
    });

    function mettreAJour() {
        let liste = [...VOITURES];
        if (filtreMarque.value !== "toutes") {
            liste = liste.filter(v => v.marque === filtreMarque.value);
        }
        if (tri.value === "prix-asc") liste.sort((a, b) => a.prix - b.prix);
        if (tri.value === "prix-desc") liste.sort((a, b) => b.prix - a.prix);

        afficherVoitures(catalogue, liste);
        compteur.textContent = liste.length + " voiture(s) affichée(s)";
    }

    filtreMarque.addEventListener("change", mettreAJour);
    tri.addEventListener("change", mettreAJour);
    mettreAJour();
}

// ===== Formulaire de contact =====
function initialiserFormulaire() {
    const formulaire = document.getElementById("formulaire-contact");
    if (!formulaire) return;
    const retour = document.getElementById("retour");

    formulaire.addEventListener("submit", e => {
        e.preventDefault();
        const nom = document.getElementById("nom").value.trim();
        const telephone = document.getElementById("telephone").value.trim();
        const message = document.getElementById("message").value.trim();

        if (!nom || !telephone || !message) {
            retour.textContent = "Veuillez remplir tous les champs.";
            retour.className = "retour erreur";
            return;
        }
        retour.textContent = "Merci " + nom + " ! Nous vous rappelons très vite.";
        retour.className = "retour ok";
        formulaire.reset();
    });
}

// ===== Bouton "Réserver" (fonctionne sur toutes les pages) =====
document.addEventListener("click", e => {
    const bouton = e.target.closest(".btn-reserver");
    if (!bouton) return;
    const voiture = VOITURES.find(v => v.id === Number(bouton.dataset.id));
    if (voiture) {
        afficherMessage("Demande envoyée pour la " + voiture.marque + " " + voiture.modele + ". Nous vous rappelons sous 24 h.");
    }
});

// ===== Démarrage =====
document.addEventListener("DOMContentLoaded", () => {
    initialiserAccueil();
    initialiserCatalogue();
    initialiserFormulaire();
});
