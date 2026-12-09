'use strict';

/* ================= Catalogue ================= */

const PRODUITS = [
  {
    id: 'lutin-gourmand',
    nom: 'Lutin Gourmand',
    theme: 'noel',
    themeLabel: '🎄 Noël',
    emoji: '🧝',
    image: 'images/noel-01.jpg',
    description: 'Un lutin friand lové dans son pot, senteurs de chocolat chaud et de pain d’épices.'
  },
  {
    id: 'marshmallow-fondue',
    nom: 'Marshmallow Fondue',
    theme: 'noel',
    themeLabel: '🎄 Noël',
    emoji: '🍡',
    image: 'images/marshmallow-03.jpg',
    description: 'Guimauves fondantes et douceur vanillée : la bougie la plus gourmande de l’hiver.'
  },
  {
    id: 'noisette-enrobee',
    nom: 'Noisette Enrobée',
    theme: 'noel',
    themeLabel: '🎄 Noël',
    emoji: '🍫',
    image: 'images/marshmallow-05.jpg',
    description: 'Un écrin doré au parfum de praliné croquant, pour les gourmands exigeants.'
  },
  {
    id: 'citrouille-malicieuse',
    nom: 'Citrouille Malicieuse',
    theme: 'halloween',
    themeLabel: '🎃 Halloween',
    emoji: '🎃',
    image: 'images/foret-06.jpg',
    description: 'Sourire grimaçant et parfum épicé de potiron : Halloween version cosy.'
  },
  {
    id: 'hibou-de-la-foret',
    nom: 'Hibou de la Forêt',
    theme: 'halloween',
    themeLabel: '🎃 Halloween',
    emoji: '🦉',
    image: 'images/foret-01.jpg',
    description: 'Champignons, feuilles mortes et un hibou mystérieux : balade en forêt automnale.'
  },
  {
    id: 'ecureuil-automnal',
    nom: 'Écureuil Automnal',
    theme: 'halloween',
    themeLabel: '🍂 Automne',
    emoji: '🐿️',
    image: 'images/foret-02.jpg',
    description: 'Glands, feuilles dorées et sous-bois : un écureuil au parfum boisé et réconfortant.'
  },
  {
    id: 'herisson-des-fleurs',
    nom: 'Hérisson des Fleurs',
    theme: 'ete',
    themeLabel: '☀️ Été',
    emoji: '🦔',
    image: 'images/foret-03.jpg',
    description: 'Un petit hérisson dans un jardin fleuri, senteurs de fleurs blanches et de miel.'
  },
  {
    id: 'vache-des-champs',
    nom: 'Vache des Champs',
    theme: 'ete',
    themeLabel: '☀️ Été',
    emoji: '🐮',
    image: 'images/foret-05.jpg',
    description: 'La Highland cow des prairies fleuries, au parfum d’herbe fraîche et de fleurs sauvages.'
  },
  {
    id: 'marguerite-des-ours',
    nom: 'Marguerite des Ours',
    theme: 'saint-valentin',
    themeLabel: '💗 Saint-Valentin',
    emoji: '🌼',
    image: 'images/marshmallow-04.jpg',
    description: 'Marguerites délicates et petit ourson : la bougie tendresse par excellence.'
  },
  {
    id: 'hibou-seduisant',
    nom: 'Hibou Séduisant',
    theme: 'saint-valentin',
    themeLabel: '💗 Saint-Valentin',
    emoji: '🦉',
    image: 'images/marshmallow-02.jpg',
    description: 'Un hibou tout doux, lové dans sa fondue blanche, pour une déclaration pleine de charme.'
  }
];

const GALERIE = [
  'images/marshmallow-01.jpg', 'images/marshmallow-02.jpg', 'images/marshmallow-03.jpg',
  'images/marshmallow-04.jpg', 'images/marshmallow-05.jpg', 'images/noel-01.jpg',
  'images/noel-02.jpg', 'images/noel-03.jpg', 'images/noel-04.jpg', 'images/noel-05.jpg',
  'images/foret-01.jpg', 'images/foret-02.jpg', 'images/foret-03.jpg',
  'images/foret-04.jpg', 'images/foret-05.jpg', 'images/foret-06.jpg'
];

const PRIX_UNITAIRE = 15;
const CHANCES_PREMIUM = 10;
const TOTAL_TIRAGE = 200;
const MODELE_PREMIUM = { nom: 'Modèle Mystère PREMIUM ✨', emoji: '💎' };

/* ================= État panier ================= */

let panier = JSON.parse(localStorage.getItem('panier-usdb') || '[]');

function sauverPanier() {
  localStorage.setItem('panier-usdb', JSON.stringify(panier));
}

function ajouterAuPanier(nom, prix, emoji) {
  const existant = panier.find(l => l.nom === nom);
  if (existant) {
    existant.qte += 1;
  } else {
    panier.push({ nom, prix, emoji, qte: 1 });
  }
  sauverPanier();
  rafraichirPanier();
  toast(`✅ ${nom} ajouté au panier !`);
}

function changerQte(index, delta) {
  panier[index].qte += delta;
  if (panier[index].qte <= 0) panier.splice(index, 1);
  sauverPanier();
  rafraichirPanier();
}

function supprimerLigne(index) {
  panier.splice(index, 1);
  sauverPanier();
  rafraichirPanier();
}

/* ================= Rendu boutique ================= */

const grille = document.getElementById('grille-produits');

function afficherProduits(theme = 'tous') {
  grille.innerHTML = '';
  const liste = theme === 'tous' ? PRODUITS : PRODUITS.filter(p => p.theme === theme);
  liste.forEach(p => {
    const carte = document.createElement('article');
    carte.className = 'carte';
    carte.innerHTML = `
      <div class="carte-visuel">
        <img src="${p.image}" alt="Bougie ${p.nom}" loading="lazy">
        <span class="carte-theme">${p.themeLabel}</span>
        <span class="carte-emoji">${p.emoji}</span>
      </div>
      <div class="carte-contenu">
        <h3>${p.nom}</h3>
        <p class="carte-desc">${p.description}</p>
        <div class="carte-pied">
          <span class="carte-prix">${PRIX_UNITAIRE}&nbsp;€</span>
          <button class="btn-ajouter" data-nom="${p.nom}" data-emoji="${p.emoji}">Ajouter</button>
        </div>
      </div>`;
    grille.appendChild(carte);
  });
}

afficherProduits();

document.getElementById('filtres').addEventListener('click', e => {
  const btn = e.target.closest('.filtre');
  if (!btn) return;
  document.querySelectorAll('.filtre').forEach(f => f.classList.remove('actif'));
  btn.classList.add('actif');
  afficherProduits(btn.dataset.theme);
});

grille.addEventListener('click', e => {
  const btn = e.target.closest('.btn-ajouter');
  if (!btn) return;
  ajouterAuPanier(btn.dataset.nom, PRIX_UNITAIRE, btn.dataset.emoji);
});

document.querySelectorAll('.btn-ajouter-pack').forEach(btn => {
  btn.addEventListener('click', () => {
    ajouterAuPanier(btn.dataset.nom, Number(btn.dataset.prix), btn.dataset.emoji);
    ouvrirPanier();
  });
});

/* ================= Panier UI ================= */

const panierEl = document.getElementById('panier');
const overlayEl = document.getElementById('overlay');
const panierContenu = document.getElementById('panier-contenu');
const panierTotal = document.getElementById('panier-total-valeur');
const panierCompteur = document.getElementById('panier-compteur');

function totalPanier() {
  return panier.reduce((t, l) => t + l.prix * l.qte, 0);
}

function rafraichirPanier() {
  panierCompteur.textContent = panier.reduce((t, l) => t + l.qte, 0);
  panierTotal.innerHTML = `${totalPanier()}&nbsp;€`;

  if (panier.length === 0) {
    panierContenu.innerHTML = `
      <div class="panier-vide">
        <span>🕯️</span>
        <p>Votre panier est vide…<br>Un petit soupçon de bougie peut-être ?</p>
      </div>`;
    return;
  }

  panierContenu.innerHTML = panier.map((l, i) => `
    <div class="panier-ligne">
      <span class="panier-ligne-emoji">${l.emoji}</span>
      <div class="panier-ligne-info">
        <div class="panier-ligne-nom">${l.nom}</div>
        <div class="panier-ligne-prix">${l.prix}&nbsp;€ × ${l.qte} = ${l.prix * l.qte}&nbsp;€</div>
      </div>
      <div class="panier-ligne-qte">
        <button data-action="moins" data-i="${i}" aria-label="Retirer un">−</button>
        <strong>${l.qte}</strong>
        <button data-action="plus" data-i="${i}" aria-label="Ajouter un">+</button>
      </div>
      <button class="panier-ligne-suppr" data-action="suppr" data-i="${i}" aria-label="Supprimer">🗑️</button>
    </div>`).join('');
}

panierContenu.addEventListener('click', e => {
  const btn = e.target.closest('button[data-action]');
  if (!btn) return;
  const i = Number(btn.dataset.i);
  if (btn.dataset.action === 'plus') changerQte(i, 1);
  if (btn.dataset.action === 'moins') changerQte(i, -1);
  if (btn.dataset.action === 'suppr') supprimerLigne(i);
});

function ouvrirPanier() {
  panierEl.classList.add('ouvert');
  overlayEl.classList.add('ouvert');
}
function fermerPanier() {
  panierEl.classList.remove('ouvert');
  overlayEl.classList.remove('ouvert');
  navEl.classList.remove('ouvert');
}

document.getElementById('btn-panier').addEventListener('click', ouvrirPanier);
document.getElementById('panier-fermer').addEventListener('click', fermerPanier);
overlayEl.addEventListener('click', fermerPanier);

/* ================= Menu mobile ================= */

const navEl = document.getElementById('nav');
document.getElementById('btn-burger').addEventListener('click', () => navEl.classList.toggle('ouvert'));
navEl.addEventListener('click', e => {
  if (e.target.tagName === 'A') navEl.classList.remove('ouvert');
});

/* ================= Commande via DM Instagram ================= */

function resumeCommande() {
  if (panier.length === 0) return null;
  const lignes = panier.map(l => `• ${l.qte} × ${l.nom} — ${l.prix * l.qte} €`).join('\n');
  return `Bonjour Un Soupçon de Bougie ! 🕯️\nJe souhaite commander :\n${lignes}\n\nTOTAL : ${totalPanier()} €`;
}

document.getElementById('panier-commander').addEventListener('click', () => {
  const resume = resumeCommande();
  if (!resume) {
    toast('Votre panier est vide 🙂');
    return;
  }
  navigator.clipboard?.writeText(resume).then(
    () => toast('📋 Récapitulatif copié ! Collez-le dans le DM Instagram'),
    () => {}
  );
});

document.getElementById('lien-commande').addEventListener('click', () => {
  const resume = resumeCommande();
  if (resume) {
    navigator.clipboard?.writeText(resume).then(
      () => toast('📋 Récapitulatif copié ! Collez-le dans le DM Instagram'),
      () => {}
    );
  }
});

/* ================= Galerie ================= */

const galerieEl = document.getElementById('galerie-grille');
if (galerieEl) {
  galerieEl.innerHTML = GALERIE.map(src =>
    `<figure class="galerie-item"><img src="${src}" alt="Création artisanale Un Soupçon de Bougie" loading="lazy"></figure>`
  ).join('');
}

/* ================= Démo tirage Pack Mystère ================= */

const btnTirage = document.getElementById('btn-tirage');
const tirageResultat = document.getElementById('tirage-resultat');

btnTirage.addEventListener('click', () => {
  btnTirage.disabled = true;
  btnTirage.textContent = '🎲 Tirage en cours…';
  tirageResultat.hidden = true;

  setTimeout(() => {
    const premium = Math.floor(Math.random() * TOTAL_TIRAGE) < CHANCES_PREMIUM;
    tirageResultat.hidden = false;
    tirageResultat.classList.toggle('premium', premium);

    if (premium) {
      tirageResultat.innerHTML = `💎 <strong>INCROYABLE !</strong> Vous avez décroché le <strong>${MODELE_PREMIUM.nom}</strong> (${CHANCES_PREMIUM} chances sur ${TOTAL_TIRAGE}) !<br>Une pièce unique et exceptionnelle vous attend 🤩`;
    } else {
      const modele = PRODUITS[Math.floor(Math.random() * PRODUITS.length)];
      tirageResultat.innerHTML = `${modele.emoji} Votre bougie mystère : <strong>${modele.nom}</strong> !<br>Toujours ${CHANCES_PREMIUM} chances sur ${TOTAL_TIRAGE} de décrocher le modèle PREMIUM… retentez votre chance ! 😉`;
    }

    btnTirage.disabled = false;
    btnTirage.textContent = '🎲 Rejouer la démo';
  }, 900);
});

/* ================= Toast ================= */

const toastEl = document.getElementById('toast');
let toastTimer;
function toast(message) {
  toastEl.textContent = message;
  toastEl.classList.add('visible');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toastEl.classList.remove('visible'), 2800);
}

/* ================= Divers ================= */

document.getElementById('annee').textContent = new Date().getFullYear();
rafraichirPanier();
