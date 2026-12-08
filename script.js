'use strict';

/* ================= Catalogue ================= */

const PRODUITS = [
  {
    id: 'lutin-gourmand',
    nom: 'Lutin Gourmand',
    theme: 'noel',
    themeLabel: '🎄 Noël',
    emoji: '🧝',
    fond: 'linear-gradient(160deg, #b8d0e8, #e8f1fa)',
    description: 'Un lutin friand lové dans son pot, senteurs de chocolat chaud et de pain d’épices.'
  },
  {
    id: 'marshmallow-fondue',
    nom: 'Marshmallow Fondue',
    theme: 'noel',
    themeLabel: '🎄 Noël',
    emoji: '🍡',
    fond: 'linear-gradient(160deg, #f4e3d0, #fdf1e3)',
    description: 'Guimauves fondantes et douceur vanillée : la bougie la plus gourmande de l’hiver.'
  },
  {
    id: 'noisette-enrobee',
    nom: 'Noisette Enrobée',
    theme: 'noel',
    themeLabel: '🎄 Noël',
    emoji: '🍫',
    fond: 'linear-gradient(160deg, #d9b98c, #f0e0c8)',
    description: 'Un écrin doré au parfum de praliné croquant, pour les gourmands exigeants.'
  },
  {
    id: 'citrouille-malicieuse',
    nom: 'Citrouille Malicieuse',
    theme: 'halloween',
    themeLabel: '🎃 Halloween',
    emoji: '🎃',
    fond: 'linear-gradient(160deg, #e8a24b, #f7d9a8)',
    description: 'Sourire grimaçant et parfum épicé de potiron : Halloween version cosy.'
  },
  {
    id: 'hibou-de-la-foret',
    nom: 'Hibou de la Forêt',
    theme: 'halloween',
    themeLabel: '🎃 Halloween',
    emoji: '🦉',
    fond: 'linear-gradient(160deg, #8a9a6b, #cfd8b8)',
    description: 'Champignons, feuilles mortes et un hibou mystérieux : balade en forêt automnale.'
  },
  {
    id: 'ecureuil-automnal',
    nom: 'Écureuil Automnal',
    theme: 'halloween',
    themeLabel: '🍂 Automne',
    emoji: '🐿️',
    fond: 'linear-gradient(160deg, #c98a3d, #ecd3a8)',
    description: 'Glands, feuilles dorées et sous-bois : un écureuil au parfum boisé et réconfortant.'
  },
  {
    id: 'herisson-des-fleurs',
    nom: 'Hérisson des Fleurs',
    theme: 'ete',
    themeLabel: '☀️ Été',
    emoji: '🦔',
    fond: 'linear-gradient(160deg, #a8c686, #e2efcf)',
    description: 'Un petit hérisson dans un jardin fleuri, senteurs de fleurs blanches et de miel.'
  },
  {
    id: 'vache-des-champs',
    nom: 'Vache des Champs',
    theme: 'ete',
    themeLabel: '☀️ Été',
    emoji: '🐮',
    fond: 'linear-gradient(160deg, #b39ddb, #e6dcf5)',
    description: 'La Highland cow des prairies fleuries, au parfum d’herbe fraîche et de fleurs sauvages.'
  },
  {
    id: 'coeur-fondant',
    nom: 'Cœur Fondant',
    theme: 'saint-valentin',
    themeLabel: '💗 Saint-Valentin',
    emoji: '💖',
    fond: 'linear-gradient(160deg, #f2a0a5, #fde3e5)',
    description: 'Fleurs et gourmandises au cœur de la bougie : la déclaration parfaite.'
  },
  {
    id: 'fraise-seduisante',
    nom: 'Fraise Séduisante',
    theme: 'saint-valentin',
    themeLabel: '💗 Saint-Valentin',
    emoji: '🍓',
    fond: 'linear-gradient(160deg, #e86a7a, #fbcfd6)',
    description: 'Fraises sucrées et pétales de rose : un bouquet gourmand à faire fondre.'
  }
];

const PRIX_UNITAIRE = 18;
const CHANCE_PREMIUM = 200;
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
      <div class="carte-visuel" style="background:${p.fond}">
        <span class="carte-theme">${p.themeLabel}</span>
        ${p.emoji}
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

/* ================= Démo tirage Pack Mystère ================= */

const btnTirage = document.getElementById('btn-tirage');
const tirageResultat = document.getElementById('tirage-resultat');

btnTirage.addEventListener('click', () => {
  btnTirage.disabled = true;
  btnTirage.textContent = '🎲 Tirage en cours…';
  tirageResultat.hidden = true;

  setTimeout(() => {
    const premium = Math.floor(Math.random() * CHANCE_PREMIUM) === 0;
    tirageResultat.hidden = false;
    tirageResultat.classList.toggle('premium', premium);

    if (premium) {
      tirageResultat.innerHTML = `💎 <strong>INCROYABLE !</strong> Vous avez décroché le <strong>${MODELE_PREMIUM.nom}</strong> (1 chance sur ${CHANCE_PREMIUM}) !<br>Une pièce unique et exceptionnelle vous attend 🤩`;
    } else {
      const modele = PRODUITS[Math.floor(Math.random() * PRODUITS.length)];
      tirageResultat.innerHTML = `${modele.emoji} Votre bougie mystère : <strong>${modele.nom}</strong> !<br>Toujours 1 chance sur ${CHANCE_PREMIUM} de décrocher le modèle PREMIUM… retentez votre chance ! 😉`;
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
