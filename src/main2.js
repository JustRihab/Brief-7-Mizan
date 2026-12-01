import { request } from "./api2.js";
import { articlesCards } from "./render2.js";
import { sauvegarderFavoris, recupererFavoris } from "./storage2.js";

const menuBtn = document.getElementById("menu-btn");
const sidebar = document.getElementById("sidebar");
const overlay = document.getElementById("sidebar-overlay");
let articles = [];
const erreurArticles = document.getElementById("erreur-articles");
const messageVide = document.getElementById("message-vide");
const actualiserBtn = document.getElementById("actualiser-articles");
const rechercheArticle = document.getElementById("recherche-article");
const filtreStatut = document.getElementById("filtre-statut");
filtreStatut.value = localStorage.getItem("filtreStatut") || "";
const triArticles = document.getElementById("tri-articles");
triArticles.value = localStorage.getItem("triArticles") || "";
const modalDetails = document.getElementById("modal-details");
const modalTitre = document.getElementById("modal-titre");
const modalPrix = document.getElementById("modal-prix");
const modalStatut = document.getElementById("modal-statut");
const modalDate = document.getElementById("modal-date");
const modalDescription = document.getElementById("modal-description");
const fermerModal = document.getElementById("fermer-modal");
const formArticle = document.getElementById("form-article");
const titreArticle = document.getElementById("titre-article");
const prixArticle = document.getElementById("prix-article");
const descriptionArticle = document.getElementById("description-article");
const boutonsOuvrirFormulaire = document.querySelectorAll('[data-action="ouvrir-formulaire"]');
const formulaireSection = document.getElementById("formulaire-article");
const annulerFormulaire = document.getElementById("annuler-formulaire");
const erreurFormulaire = document.getElementById("erreur-formulaire");
const enregistrerBtn = document.getElementById("enregistrer-article");
const succesFormulaire = document.getElementById("succes-formulaire");
const confirmationSuppression = document.getElementById("confirmation-suppression");
const confirmerSuppression = document.getElementById("confirmer-suppression");
const annulerSuppression = document.getElementById("annuler-suppression");
const succesArticles = document.getElementById("succes-articles");
let articleASupprimer = null;
let articleEnModification = null;
const chargementArticles = document.getElementById("chargement-articles");
const reessayerArticles = document.getElementById("reessayer-articles");
let favoris = recupererFavoris();
const devise = document.getElementById("devise");
devise.value = localStorage.getItem("devise") || "MAD";
const changerTheme = document.getElementById("changer-theme");
let theme = localStorage.getItem("theme") || "clair";

function appliquerTheme() {
    if (theme === "sombre") {
        document.documentElement.classList.add("dark");
    }
    else {
        document.documentElement.classList.remove("dark");
    }
}
appliquerTheme();

function changerFavori(id) {
    if (favoris.includes(id)) {
        favoris = favoris.filter((favoriId) => {
            return favoriId !== id;
        });
    }
    else {
        favoris.push(id);
    }
    sauvegarderFavoris(favoris);
    appliquerFiltres();
}

function ouvrirConfirmationSuppression(id) {
    articleASupprimer = id;
    confirmationSuppression.classList.remove("hidden");
}

function appliquerFiltres() {
    const recherche = rechercheArticle.value.toLowerCase();
    const selectfiltre = filtreStatut.value;
    const selectTri = triArticles.value;
    const articleRechercheAndSelect = articles.filter(article => {
        return article.titre.toLowerCase().includes(recherche) && (selectfiltre === "" || article.statut === selectfiltre);   
    });
    if (articles.length === 0) {
        messageVide.classList.remove("hidden");
        messageVide.textContent = "Aucun article disponible pour le moment.";
    }
    else if (articleRechercheAndSelect.length === 0) {
        messageVide.classList.remove("hidden");
        messageVide.textContent = "Aucun article trouvé.";
    }
    else {
        messageVide.classList.add("hidden");
    }
    if (selectTri === "prix") {
        articleRechercheAndSelect.sort((a, b) => a.prix - b.prix);
    }
    else if (selectTri === "titre") {
        articleRechercheAndSelect.sort((a, b) => a.titre.localeCompare(b.titre));
    }
    else if (selectTri === "date") {
        articleRechercheAndSelect.sort((a, b) => {
            return new Date(a.date) - new Date(b.date);
        });
    }
    articlesCards(articleRechercheAndSelect, chargerArticle, ouvrirConfirmationSuppression, modifierArticle, changerStatutArticle, favoris, changerFavori);
}

async function chargerArticles() {
    chargementArticles.classList.remove("hidden");
    erreurArticles.classList.add("hidden");
    reessayerArticles.classList.add("hidden");
    messageVide.classList.add("hidden");
    try {
        articles = await request("/articles");
        appliquerFiltres();
    }
    catch (error) {
    if (error.status === 404) {
        erreurArticles.textContent = "Ressource introuvable.";
    }
    else if (error.status === 500) {
        erreurArticles.textContent = "Erreur serveur, veuillez réessayer.";
    }
    else {
        erreurArticles.textContent = error.message;
    }
    erreurArticles.classList.remove("hidden");
    reessayerArticles.classList.remove("hidden");
    }
    finally {
        chargementArticles.classList.add("hidden");
    }
}
chargerArticles();

async function chargerArticle(id) {
    try {
        const article = await request(`/articles/${id}`);
        modalTitre.textContent = article.titre;
        modalPrix.textContent = `Prix : ${article.prix} MAD`;
        modalStatut.textContent = `Statut : ${article.statut}`;
        modalDate.textContent = `Date : ${article.date}`;
        modalDescription.textContent = `Description : ${article.description}`;
        modalDetails.classList.remove("hidden");
    }
    catch (error) {
        console.log(error.message);
    }
}

async function modifierArticle(id) {
    try {
        const article = await request(`/articles/${id}`);
        articleEnModification = id;
        titreArticle.value = article.titre;
        prixArticle.value = article.prix;
        descriptionArticle.value = article.description;
        erreurFormulaire.classList.add("hidden");
        succesFormulaire.classList.add("hidden");
        formulaireSection.classList.remove("hidden");
    }
    catch (error) {
        erreurArticles.textContent = error.message;
        erreurArticles.classList.remove("hidden");
    }
}

async function changerStatutArticle(id) {
    const articleActuel = articles.find((article) => {
        return article.id === id;
    });
    let nouveauStatut = "";
    if (articleActuel.statut === "disponible") {
        nouveauStatut = "réservé";
    }
    else {
        nouveauStatut = "disponible";
    }
    try {
        const articleModifie = await request(`/articles/${id}`, {
            method: "PATCH",
            body: JSON.stringify({
                statut: nouveauStatut
            })
        });
        articles = articles.map((article) => {
            if (article.id === id) {
                return articleModifie;
            }
            return article;
        });
        appliquerFiltres();
    }
    catch (error) {
        erreurArticles.textContent = error.message;
        erreurArticles.classList.remove("hidden");
    }
}

menuBtn.addEventListener("click", () => {
    sidebar.classList.toggle("-translate-x-full");
    overlay.classList.toggle("hidden");
    if (sidebar.classList.contains("-translate-x-full")) {
      menuBtn.textContent = "Menu ☰";
    } else {
      menuBtn.textContent = "✕";
    }
});
    
overlay.addEventListener("click", () => {
    sidebar.classList.add("-translate-x-full");
    overlay.classList.add("hidden");
    menuBtn.textContent = "Menu ☰";
});

actualiserBtn.addEventListener("click", () => {
    rechercheArticle.value = "";
    filtreStatut.value = "";
    triArticles.value = "";
    localStorage.setItem("filtreStatut", "");
    localStorage.setItem("triArticles", "");
    chargerArticles();
});

rechercheArticle.addEventListener("input", () => {
    appliquerFiltres();
});

filtreStatut.addEventListener("change", () => {
    localStorage.setItem("filtreStatut", filtreStatut.value);
    appliquerFiltres();
});

triArticles.addEventListener("change", () => {
    localStorage.setItem("triArticles", triArticles.value);
    appliquerFiltres();
});

fermerModal.addEventListener("click", () => {
    modalDetails.classList.add("hidden");
});

boutonsOuvrirFormulaire.forEach((bouton) => {
    bouton.addEventListener("click", () => {
        articleEnModification = null;
        formArticle.reset();
        erreurFormulaire.classList.add("hidden");
        succesFormulaire.classList.add("hidden");
        formulaireSection.classList.remove("hidden");
    });
});

annulerFormulaire.addEventListener("click", () => {
    articleEnModification = null;
    formArticle.reset();
    formulaireSection.classList.add("hidden");
});

formArticle.addEventListener("submit", async (event) => {
    event.preventDefault();
    const titre = titreArticle.value.trim();
    const prix = Number(prixArticle.value);
    const description = descriptionArticle.value.trim();
    erreurFormulaire.classList.add("hidden");
    succesFormulaire.classList.add("hidden");
    if (titre.length < 3 || titre.length > 80) {
        erreurFormulaire.textContent = "Le titre doit contenir entre 3 et 80 caractères.";
        erreurFormulaire.classList.remove("hidden");
        return;
    }
    if (description.length < 10) {
        erreurFormulaire.textContent = "La description doit contenir au moins 10 caractères.";
        erreurFormulaire.classList.remove("hidden");
        return;
    }
    if (prix <= 0) {
        erreurFormulaire.textContent = "Le prix doit être un nombre supérieur à 0.";
        erreurFormulaire.classList.remove("hidden");
        return;
    }
    const nouvelArticle = {
        titre: titre,
        prix: prix,
        description: description,
        statut: "disponible",
        date: new Date().toISOString().split("T")[0]
    };
    try {
        enregistrerBtn.disabled = true;
        enregistrerBtn.textContent = "Enregistrement...";
        if (articleEnModification !== null) {
            const articleActuel = articles.find((article) => {
                return article.id === articleEnModification;
        });
        const articleModifie = await request(`/articles/${articleEnModification}`, {
            method: "PUT",
            body: JSON.stringify({
                ...nouvelArticle,
                statut: articleActuel.statut,
                date: articleActuel.date
            })
        });
        articles = articles.map((article) => {
            if (article.id === articleEnModification) {
                return articleModifie;
            }
            return article;
        });
        succesArticles.textContent = "Article modifié avec succès !";
        succesArticles.classList.remove("hidden");
        setTimeout(() => {
            succesArticles.classList.add("hidden");
        }, 2000);
        articleEnModification = null;
    }
    else {
        const articleAjoute = await request("/articles", {
            method: "POST",
            body: JSON.stringify(nouvelArticle)
        });
        articles.push(articleAjoute);
        succesArticles.textContent = "Article ajouté avec succès !";
        succesArticles.classList.remove("hidden");
        setTimeout(() => {
            succesArticles.classList.add("hidden");
        }, 2000);
    }
    appliquerFiltres();
    formArticle.reset();
    formulaireSection.classList.add("hidden");
    }
    catch (error) {
        erreurFormulaire.textContent = error.message;
        erreurFormulaire.classList.remove("hidden");
    }
    finally {
        enregistrerBtn.disabled = false;
        enregistrerBtn.textContent = "Enregistrer";
    }
});

annulerSuppression.addEventListener("click", () => {
    confirmationSuppression.classList.add("hidden");
    articleASupprimer = null;
});

confirmerSuppression.addEventListener("click", async () => {
    if (articleASupprimer === null) {
        return;
    }
    try {
        await request(`/articles/${articleASupprimer}`, {
            method: "DELETE"
        });
        articles = articles.filter((article) => {
            return article.id !== articleASupprimer;
        });
        favoris = favoris.filter((favoriId) => {
            return favoriId !== articleASupprimer;
        });
        sauvegarderFavoris(favoris);
        confirmationSuppression.classList.add("hidden");
        articleASupprimer = null;
        succesArticles.textContent = "Article supprimé avec succès !";
        succesArticles.classList.remove("hidden");
        setTimeout(() => {
            succesArticles.classList.add("hidden");
        }, 2000);
        appliquerFiltres();
    }
    catch (error) {
        erreurArticles.textContent = error.message;
        erreurArticles.classList.remove("hidden");
    }
});

reessayerArticles.addEventListener("click", () => {
    chargerArticles();
});

devise.addEventListener("change", () => {
    localStorage.setItem("devise", devise.value);
});

changerTheme.addEventListener("click", () => {
    if (theme === "clair") {
        theme = "sombre";
    }
    else {
        theme = "clair";
    }
    localStorage.setItem("theme", theme);
    appliquerTheme();
});