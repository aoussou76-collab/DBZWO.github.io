const url = "https://dragonball-api.com/api/characters";

fetch(url)
.then(reponse => reponse.json())
.then(donnees => {
const grille = document.querySelector("#grille-personnages");

donnees.items.forEach(personnage => {
const carte = document.createElement("article");

carte.innerHTML = `
<h3>${personnage.name}</h3>
<img src="${personnage.image}" width="150">
`;

grille.appendChild(carte);
});
})
.catch(erreur => console.error(erreur));


