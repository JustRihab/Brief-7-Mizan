const listeArticles = document.getElementById("liste-articles");

export function articlesCards(articles, chargerArticle, ouvrirConfirmationSuppression, modifierArticle, changerStatutArticle, favoris, changerFavori) {
    listeArticles.textContent = "";
    articles.forEach(article => {
        const card = document.createElement("div");
        const nom = document.createElement("h2");
        const pPrix = document.createElement("p");
        const pStatut = document.createElement("p");
        const pDate = document.createElement("p");
        const btnDetails = document.createElement("button");
        const btnSupprimer = document.createElement("button");
        const btnModifier = document.createElement("button");
        const btnStatut = document.createElement("button");
        const btnFavori = document.createElement("button");
        const actions = document.createElement("div");
        card.className = "bg-[#F5F2EC] dark:bg-gray-800 p-5 border border-[#E8DFD0] dark:border-gray-700 rounded-2xl shadow-sm hover:shadow-md transition flex flex-col h-full";
        nom.textContent = article.titre;
        nom.className = "font-bold text-2xl text-[#172A46] dark:text-white font-serif";
        pPrix.textContent =article.prix;
        pPrix.className = "font-bold text-[#B8860B] dark:text-yellow-400";
        pStatut.textContent = article.statut;
        if (article.statut === "disponible") {
            pStatut.className = "font-serif text-green-700 dark:text-green-400";
        }
        else {
            pStatut.className = "font-serif text-red-700 dark:text-red-400";
        }
        pDate.textContent =article.date;
        pDate.className = "font-mono font-semibold text-gray-500 dark:text-gray-300";
        btnDetails.textContent = "👁️‍🗨️ Voir détails";
        btnDetails.className = "p-1 rounded-lg border border-gray-300 dark:border-gray-600 text-gray-800 dark:text-gray-200 hover:bg-gray-200 dark:hover:bg-gray-700";
        btnSupprimer.textContent = "🗑️ Supprimer";
        btnSupprimer.className = "bg-red-700 text-white p-2 rounded-lg hover:bg-red-800 transition";
        btnModifier.textContent = "🖋️ Modifier";
        btnModifier.className = "bg-[#172A46] text-white p-2 rounded-lg hover:bg-[#243B5A] transition";
        if (article.statut === "disponible") {
            btnStatut.textContent = "↺ Réserver";
            btnStatut.className = "border border-green-600 text-green-700 dark:text-green-400 dark:border-green-500 p-2 rounded-lg hover:bg-green-50 dark:hover:bg-green-900 transition";
        }
        else {
            btnStatut.textContent = "↺ Rendre disponible";
            btnStatut.className = "border border-blue-600 text-blue-700 dark:text-blue-400 dark:border-blue-500 p-2 rounded-lg hover:bg-blue-50 dark:hover:bg-blue-900 transition";
        }
        if (favoris.includes(article.id)) {
            btnFavori.textContent = "★ Retirer des favoris";
            btnFavori.className = "text-gray-700 dark:text-gray-200 hover:text-yellow-600 dark:hover:text-yellow-400";
        }
        else {
            btnFavori.textContent = "☆ Ajouter aux favoris";
            btnFavori.className = "text-gray-700 dark:text-gray-200 hover:text-yellow-600 dark:hover:text-yellow-400";
        }
        actions.className = "flex items-center gap-2 mt-auto pt-4 flex-wrap";
        btnDetails.addEventListener("click", () => {
            chargerArticle(article.id);
        });
        btnSupprimer.addEventListener("click", () => {
            ouvrirConfirmationSuppression(article.id);
        });
        btnModifier.addEventListener("click", () => {
            modifierArticle(article.id);
        });
        btnStatut.addEventListener("click", () => {
            changerStatutArticle(article.id);
        });
        btnFavori.addEventListener("click", () => changerFavori(article.id));
        actions.append(btnDetails, btnSupprimer, btnModifier, btnStatut, btnFavori);
        card.append(nom, pPrix, pStatut, pDate, actions);
        listeArticles.append(card);
    });
}
 