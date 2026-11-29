export function sauvegarderFavoris(favoris) {
    localStorage.setItem("favoris", JSON.stringify(favoris));
}

export function recupererFavoris() {
    const favorisStockes = localStorage.getItem("favoris");
    if (favorisStockes === null) {
        return [];
    }
    return JSON.parse(favorisStockes);
}