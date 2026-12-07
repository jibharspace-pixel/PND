// OUVRIR UNE FENÊTRE (BOUTON OU IMAGE)

const elementsOuvrir = document.querySelectorAll('[data-detail]');

for (const element of elementsOuvrir) {
    element.addEventListener('click', function () {
        const fenetre = document.getElementById(element.dataset.detail);
        fenetre.showModal();
    });
}

// FERMER UNE FENÊTRE

const boutonsFermer = document.querySelectorAll('.btn-fermer');

for (const bouton of boutonsFermer) {
    bouton.addEventListener('click', function () {
        const fenetre = bouton.closest('dialog');
        fenetre.close();
    });
}

// RETOURNER À L'ACCUEIL DEPUIS UNE FENÊTRE

const liensAccueil = document.querySelectorAll('.lien-accueil');

for (const lien of liensAccueil) {
    lien.addEventListener('click', function (evenement) {
        evenement.preventDefault();
        const fenetre = lien.closest('dialog');
        fenetre.close();
        document.getElementById('accueil').scrollIntoView({ behavior: 'smooth' });
    });
}

// PASSER À L'ÉTAPE SUIVANTE

const boutonsSuivant = document.querySelectorAll('.btn-suivant');

for (const bouton of boutonsSuivant) {
    bouton.addEventListener('click', function () {
        const fenetreActuelle = bouton.closest('dialog');
        const fenetreSuivante = document.getElementById(bouton.dataset.suivant);
        fenetreActuelle.close();
        fenetreSuivante.showModal();
    });
}

// ARRÊTER LA VIDÉO QUAND LA FENÊTRE SE FERME

const fenetres = document.querySelectorAll('.carte-detaillee');

for (const fenetre of fenetres) {
    fenetre.addEventListener('close', function () {
        const video = fenetre.querySelector('video');
        video.pause();
    });
}

// MENU MOBILE : OUVRIR ET FERMER

const header = document.querySelector('.headersite');
const boutonMenu = document.querySelector('.bouton-menu');

boutonMenu.addEventListener('click', function () {
    header.classList.toggle('menu-ouvert');

    if (header.classList.contains('menu-ouvert')) {
        boutonMenu.textContent = '✕';
        boutonMenu.setAttribute('aria-expanded', 'true');
    } else {
        boutonMenu.textContent = '☰';
        boutonMenu.setAttribute('aria-expanded', 'false');
    }
});

// FERMER LE MENU MOBILE QUAND ON CLIQUE SUR UN LIEN

const liensNavigation = document.querySelectorAll('.navigation a');

for (const lien of liensNavigation) {
    lien.addEventListener('click', function () {
        header.classList.remove('menu-ouvert');
        boutonMenu.textContent = '☰';
        boutonMenu.setAttribute('aria-expanded', 'false');
    });
}


// DIAPORAMA À PROPOS : LISTE DES IMAGES

const diaporama = document.querySelector('.apropos-diaporama');
const imageDiaporama = diaporama.querySelector('img');

const imagesApropos = [
    'img/apropos1.png',
    'img/apropos2.png',
    'img/apropos3.png',
    'img/apropos4.png',
    'img/apropos5.png',
    'img/apropos6.png'
];

const COLONNES = 6;
const LIGNES = 8;
const carreaux = [];
let numeroImage = 0;

// PRÉCHARGER LES IMAGES (ÉVITE UN CLIGNOTEMENT)

for (const chemin of imagesApropos) {
    const imageCachee = new Image();
    imageCachee.src = chemin;
}

// CRÉER LA GRILLE DE CARREAUX PAR-DESSUS L'IMAGE

for (let ligne = 0; ligne < LIGNES; ligne++) {
    for (let colonne = 0; colonne < COLONNES; colonne++) {
        const carreau = document.createElement('div');
        carreau.classList.add('carreau');

        carreau.style.width = (100 / COLONNES) + '%';
        carreau.style.height = (100 / LIGNES) + '%';
        carreau.style.left = (colonne * 100 / COLONNES) + '%';
        carreau.style.top = (ligne * 100 / LIGNES) + '%';

        carreau.style.backgroundImage = 'url(' + imagesApropos[0] + ')';
        carreau.style.backgroundSize = (COLONNES * 100) + '% ' + (LIGNES * 100) + '%';
        carreau.style.backgroundPosition = (colonne * 100 / (COLONNES - 1)) + '% ' + (ligne * 100 / (LIGNES - 1)) + '%';

        diaporama.appendChild(carreau);
        carreaux.push(carreau);
    }
}





// PASSER À L'IMAGE SUIVANTE EN DÉSAGRÉGEANT LES CARREAUX

function changerImage() {
    const numeroSuivant = (numeroImage + 1) % imagesApropos.length;

    imageDiaporama.src = imagesApropos[numeroSuivant];

    for (const carreau of carreaux) {
        carreau.style.animationDelay = Math.random() + 's';
        carreau.classList.add('disparait');
    }

    setTimeout(function () {
        numeroImage = numeroSuivant;

        for (const carreau of carreaux) {
            carreau.classList.remove('disparait');
            carreau.style.backgroundImage = 'url(' + imagesApropos[numeroImage] + ')';
        }
    }, 2000);
}

// CHANGER D'IMAGE TOUTES LES 6 SECONDES

setInterval(changerImage, 6000);