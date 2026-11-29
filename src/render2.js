const listeArticles = document.getElementById("liste-articles");

export function articlesCards(articles, chargerArticle, ouvrirConfirmationSuppression, modifierArticle, changerStatutArticle) {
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
        const actions = document.createElement("div");
        card.className = "bg-[#F5F2EC] p-5 border border-[#E8DFD0] rounded-2xl shadow-sm hover:shadow-md transition flex flex-col h-full";
        nom.textContent = article.titre;
        nom.className = "font-bold text-2xl text-[#172A46] font-serif";
        pPrix.textContent =article.prix;
        pPrix.className = "font-bold text-[#B8860B]";
        pStatut.textContent = article.statut;
        if (article.statut === "disponible") {
            pStatut.className = "font-serif text-green-700";
        }
        else {
            pStatut.className = "font-serif text-red-700";
        }
        pDate.textContent =article.date;
        pDate.className = "font-mono font-semibold";
        btnDetails.textContent = "👁️‍🗨️ Voir détails";
        btnDetails.className = "p-1 rounded-lg border hover:bg-gray-200";
        btnSupprimer.textContent = "🗑️ Supprimer";
        btnSupprimer.className = "bg-red-700 text-white p-2 rounded-lg hover:bg-red-800 transition";
        btnModifier.textContent = "🖋️ Modifier";
        btnModifier.className = "bg-[#172A46] text-white p-2 rounded-lg hover:bg-[#243B5A] transition";
        if (article.statut === "disponible") {
            btnStatut.textContent = "↺ Réserver";
            btnStatut.className = "border border-green-600 text-green-700 p-2 rounded-lg hover:bg-green-50 transition";
        }
        else {
            btnStatut.textContent = "↺ Rendre disponible";
            btnStatut.className = "border border-blue-600 text-blue-700 p-2 rounded-lg hover:bg-blue-50 transition";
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
        actions.append(btnDetails, btnSupprimer, btnModifier, btnStatut);
        card.append(nom, pPrix, pStatut, pDate, actions);
        listeArticles.append(card);
    });
}
 