console.log(window.innerWidth);//1280px taille de la fenètre du navigateur sur le pc portable.
console.log(window.innerHeight);//587px

let pages = document.getElementById('test');
let body = document.querySelector("body");
let header = document.querySelector("header");
let yHeader = header.offsetHeight;

window.addEventListener("scroll", function () {
    let menu = document.getElementById("menu");
    if (window.scrollY > yHeader+50) {
        menu.classList.add("scroll-menu");
    }
    else {
        menu.classList.remove("scroll-menu");
    }
})

// Fonctionnement_galeries_projets---------------------------------------------------------------------
function deplacement(categorie) {
    let categories = document.querySelectorAll('.cat');

    categories.forEach(cat => {
        if (cat.id === categorie) {
            cat.classList.add("visible");
        } else {
            cat.classList.remove("visible");
        }
    });
}

// Afficher "graphisme" au lancement du site
document.addEventListener("DOMContentLoaded", function() {
    deplacement('graphisme'); // Affiche la catégorie par défaut
});

// Ajout des événements aux boutons
document.getElementById('graphisme').addEventListener('click', () => deplacement('graphisme'));
document.getElementById('developpement').addEventListener('click', () => deplacement('developpement'));
document.getElementById('autre').addEventListener('click', () => deplacement('autre'));