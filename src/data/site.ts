// Contenu de référence du site vitrine Naëllys Express : mentions de la société, offres,
// communes desservies, FAQ. Mêmes valeurs que l'application et le back-office
// (dépôt naellys-express : offres, coverage_zones, parametres_societe) — à tenir à jour ensemble.

// Mentions de la société (forme, capital, RCCM, CC, dirigeant) : jamais affichées sur le site,
// à la demande de Naëllys Express (17/10/2026). Gardées ici pour mémoire seulement.
export const SOCIETE = {
  nom: 'Naëllys Express',
  forme: 'SARL',
  capital: '5 000 000 FCFA',
  rccm: 'CI-ABJ-03-2026-B12-05723',
  contribuable: '2605640U',
  siege: 'Yopougon Sable, Abidjan, Côte d’Ivoire',
  telephone: '07 15 97 83 99',
  telephoneE164: '+2250715978399',
  whatsapp: '2250715978399',
  email: 'contact@naellys-express.com',
  dirigeant: 'Brou Dominique Nyamien',
  qualite: 'Directeur Général',
  slogan: 'Vos colis, notre priorité !',
  backOffice: 'https://admin.naellys-express.com',
};

/** Conception et réalisation du site, de l'application et du back-office (17/10/2026). */
export const CONCEPTEUR = {
  nom: 'Nguessan-IT',
  raison: 'Nguessan Solutions Informatiques',
  logo: '/images/nguessan-it.png',
};

/** Fonction serveur qui enregistre les demandes du site dans le back-office (sans clé côté site). */
export const URL_DEMANDES = 'https://hyaxvynyisgmamfdadur.supabase.co/functions/v1/recevoirDemandeSite';

export const NAVIGATION = [
  { href: '/', libelle: 'Accueil' },
  { href: '/particuliers/', libelle: 'Particuliers' },
  { href: '/entreprises/', libelle: 'Entreprises' },
  { href: '/partenaires/', libelle: 'Partenaires' },
  { href: '/tarifs/', libelle: 'Tarifs' },
  { href: '/devenir-livreur/', libelle: 'Devenir livreur' },
  { href: '/faq/', libelle: 'FAQ' },
];

export const COMMUNES = [
  { nom: 'Yopougon', tarif: 1500 },
  { nom: 'Attécoubé', tarif: 2000 },
  { nom: 'Adjamé', tarif: 2000 },
  { nom: 'Plateau', tarif: 2000 },
  { nom: 'Treichville', tarif: 2000 },
  { nom: 'Koumassi', tarif: 2000 },
  { nom: 'Marcory', tarif: 2000 },
  { nom: 'Cocody', tarif: 2000 },
  { nom: 'Abobo', tarif: 2000 },
  { nom: 'Port-Bouët', tarif: 2500 },
  { nom: 'Bingerville', tarif: 2500 },
  { nom: 'Grand-Bassam', tarif: 3500 },
];

// Particuliers (12/12/2026) : plus d'offre B2C ni Découverte. Prix de la commune de livraison ;
// le Super Admin peut fixer un prix entre groupes de communes (lots), et un supplément de distance
// s'ajoute au-delà de 8 km pour toutes les courses ; remise de 300 FCFA dans un même lot (13/12/2026). Réglages : back-office, page Tarifs.
export const PRIX_PARTICULIERS = [
  {
    nom: 'Prix de la commune',
    prix: '1 500',
    unite: 'FCFA la course, au départ',
    resume: 'De 1 500 à 3 500 FCFA selon la commune de livraison. Certains trajets entre communes peuvent avoir leur propre prix.',
    atouts: ['Sans abonnement ni engagement', 'Prix affiché avant de confirmer', 'Ticket PDF de chaque commande'],
    vedette: true,
  },
  {
    nom: 'Longues distances',
    prix: '+ 500',
    unite: 'FCFA par tranche de 5 km',
    resume: 'Au-delà de 8 km entre la collecte et la livraison, un supplément s’ajoute. Petite remise quand les deux lieux sont proches, dans la même zone.',
    atouts: ['Distance calculée entre vos deux points', 'Compris dans le prix affiché', 'Rien à payer en plus à la remise'],
    vedette: false,
  },
];

export const OFFRES_ENTREPRISES = [
  {
    nom: 'Standard',
    prix: '15',
    unite: 'courses incluses par mois',
    depassement: '1 500 FCFA la course au-delà',
    atouts: [
      'Facture normalisée électronique (FNE) à partir de 10 livraisons dans le mois',
      'Coursiers salariés en priorité',
      'Tableau de bord des courses du mois',
      'Contrat signé dans l’application',
    ],
    vedette: false,
  },
  {
    nom: 'Premium',
    prix: '35',
    unite: 'courses incluses par mois',
    depassement: '1 200 FCFA la course au-delà',
    atouts: [
      'Facture normalisée électronique (FNE) dès la première livraison',
      'Coursiers salariés en priorité',
      'Tableau de bord des courses du mois',
      'Contrat signé dans l’application',
    ],
    vedette: true,
  },
];

export const ETAPES = [
  { titre: 'Vous commandez', texte: 'Collecte, livraison, créneau : le prix s’affiche avant de confirmer.' },
  { titre: 'Un coursier vérifié', texte: 'Photo, nom, téléphone et plaque de la moto : vous savez qui vient.' },
  { titre: 'Suivi en direct', texte: 'Chaque étape s’affiche, avec une notification à chaque changement.' },
  { titre: 'Remise sécurisée', texte: 'Code du destinataire et photo de preuve à chaque livraison.' },
];

export const FAQ = [
  {
    theme: 'Commander',
    questions: [
      { q: 'Quelles communes sont desservies ?', r: 'Yopougon, Attécoubé, Adjamé, Plateau, Treichville, Koumassi, Marcory, Cocody, Abobo, Port-Bouët, Bingerville et Grand-Bassam. La liste à jour est proposée au moment de la commande dans l’application.' },
      { q: 'Peut-on être livré le jour même ?', r: 'Oui. Avant 11 h, les trois créneaux (matin, après-midi, soir) sont proposés ; de 11 h à 16 h, l’après-midi et le soir ; de 16 h à 19 h, le soir. Après 19 h, la livraison se fait à partir du lendemain.' },
      { q: 'Le colis peut-il être récupéré chez quelqu’un d’autre ?', r: 'Oui : indiquez l’expéditeur (nom et téléphone) au moment de la commande. Vous pouvez aussi faire livrer une autre personne.' },
      { q: 'Quels colis sont interdits ?', r: 'Armes, produits dangereux et tout objet illicite. L’application signale un colis de la liste des colis interdits, et le coursier peut refuser un colis non conforme.' },
    ],
  },
  {
    theme: 'Livraison et sécurité',
    questions: [
      { q: 'Comment savoir qui livre mon colis ?', r: 'Dès qu’un coursier est assigné, l’application affiche sa photo, son nom complet, son téléphone et l’immatriculation de sa moto, tous vérifiés par notre équipe.' },
      { q: 'Comment le colis est-il remis ?', r: 'Le destinataire reçoit un code de vérification à 4 chiffres par SMS. Le colis n’est remis que sur présentation de ce code, et le coursier prend une photo de preuve.' },
      { q: 'Puis-je suivre le coursier ?', r: 'Oui : pendant toute la course, sa position s’affiche en direct sur une carte, avec le temps de trajet estimé selon le trafic.' },
      { q: 'Et si la livraison n’a pas pu se faire ?', r: 'Elle est reportée au lendemain, en priorité. Le coursier en explique la raison et notre équipe vous rappelle pour convenir de la livraison.' },
      { q: 'Et en cas de problème ?', r: 'Vous pouvez faire une réclamation dans les 48 heures qui suivent la livraison, depuis l’application. Notre équipe vous répond directement dans votre commande.' },
    ],
  },
  {
    theme: 'Paiement et offres',
    questions: [
      { q: 'Combien coûte une livraison ?', r: 'Le prix dépend de la commune de livraison, de 1 500 à 3 500 FCFA. Certains trajets entre communes peuvent avoir leur propre prix, un supplément de 500 FCFA par tranche de 5 km s’ajoute au-delà de 8 km, et une remise s’applique quand la collecte et la livraison sont dans la même zone. Le prix total s’affiche toujours dans l’application avant votre confirmation.' },
      { q: 'Pourquoi placer les deux points sur la carte ?', r: 'Pour guider le coursier au bon endroit et calculer la distance, donc le prix exact, avant que vous confirmiez.' },
      { q: 'Comment payer ?', r: 'Une livraison à la course se règle au coursier au moment de la remise, au prix affiché dans l’application. Les abonnements entreprise et les partenaires sont facturés selon leur contrat.' },
      { q: 'Peut-on commander le soir ou le dimanche ?', r: 'Oui. De 17 h 30 à 9 h 30, dimanche compris, votre commande est attribuée automatiquement à un coursier disponible.' },
      { q: 'Les entreprises reçoivent-elles une facture ?', r: 'Oui : une facture normalisée électronique (FNE) dès la première livraison du mois avec la formule Premium, et à partir de 10 livraisons dans le mois avec la formule Standard.' },
    ],
  },
  {
    theme: 'Partenaires et livreurs',
    questions: [
      { q: 'Comment devenir partenaire ?', r: 'Remplissez le formulaire de la page Partenaires : notre équipe vous contacte pour convenir d’un tarif par livraison, sans plafond mensuel, et de vos conditions.' },
      { q: 'Comment devenir livreur Naëllys Express ?', r: 'Envoyez votre candidature depuis la page Devenir livreur. Il faut être majeur, avoir un permis de conduire valide et, pour un indépendant, sa propre moto avec ses papiers en règle.' },
      { q: 'Comment sont payés les livreurs indépendants ?', r: 'Ils encaissent eux-mêmes le prix des livraisons payées à la remise. Pendant les 2 premiers mois d’essai, sans crédit à acheter, ils reversent la commission le jour même, avant minuit. Ensuite, ils rechargent des crédits : la commission y est prise après chaque livraison, et ils gardent tout l’argent encaissé pour la course. Les livraisons facturées leur sont réglées sur leur compte Wave. Tout est calculé dans l’application.' },
      { q: 'Quand les partenaires reçoivent-ils leur part ?', r: 'Le jour même pour une commande passée avant 12 h et livrée ce jour-là ; sinon le lendemain de la livraison, sur leur compte Wave.' },
    ],
  },
];
