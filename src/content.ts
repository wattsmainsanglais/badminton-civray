// mapQuery is what Google Maps searches for in the embedded map and directions link.
export const venues = {
  civray: {
    hall: 'Gymnase Jean-Jaurès',
    address: 'Av. Jean Jaurès, 86400 Civray',
    mapQuery: 'Gymnase Jean-Jaurès, Avenue Jean Jaurès, 86400 Civray',
  },
  savigne: {
    hall: 'Salle polyvalente',
    address: '3 Rte de Vergne, 86400 Savigné',
    mapQuery: '3 Route de Vergne, 86400 Savigné',
  },
}

export const social = {
  facebook: 'https://www.facebook.com/profile.php?id=61596578285152',
  instagram: 'https://www.instagram.com/badcivray86/',
  email: 'badcivray86@gmail.com',
}

export const content = {
  nav: { club: 'Le club', schedule: 'Créneaux', join: 'Adhésion', photos: 'Photos', contact: 'Contact' },
  hero: {
    tagline: 'Badminton loisir à Civray et Savigné. Tous niveaux, pour le plaisir de jouer.',
    cta: 'Voir les créneaux',
  },
  // Club intro, translated from Andrew's badminton.txt. One string per paragraph.
  club: {
    title: 'Le club',
    paragraphs: [
      'Bienvenue au club de badminton de Civray ! Nous sommes une association basée à Civray (86400), dans le sud de la Vienne, ouverte à tous les niveaux pour le plaisir de jouer au badminton.',
      "Nous sommes un club convivial, ouvert à tous, où l'on se retrouve pour partager notre sport de raquette préféré. Nous proposons deux séances par semaine, à Civray et à Savigné. On y pratique le badminton loisir, avec quelques compétitions prévues au cours de l'année.",
    ],
  },
  schedule: {
    title: 'Quand et où jouer',
    intro: 'Deux soirs par semaine, deux salles. Venez quand vous voulez.',
    sessions: [
      { day: 'Lundi', time: '18h30 – 21h30', place: 'Civray', venue: 'civray' as const },
      { day: 'Jeudi', time: '19h00 – 21h30', place: 'Savigné', venue: 'savigne' as const },
    ],
    directions: 'Itinéraire',
  },
  join: {
    title: 'Adhésion',
    price: '40 €',
    per: 'par an',
    text: "Une cotisation pour toute l'année, et c'est tout. Passez nous voir à une séance, on vous explique tout sur place.",
    points: ['Tous niveaux, débutants bienvenus', "Badminton loisir, quelques compétitions dans l'année", 'Deux soirs de jeu par semaine', 'Matériel fourni, raquettes en prêt pour essayer'],
  },
  // Deliberately in English
  english: {
    title: 'English speakers welcome',
    text: "Whether your French is fluent or still a work in progress, you'll find a friendly game here. Just turn up to a session and say hello. Equipment is provided, and there are rackets to borrow if you'd like to give it a try.",
  },
  photos: { title: 'À la salle' },
  contact: {
    title: 'Nous contacter',
    text: "Une question ? Écrivez-nous par email. Infos, changements d'horaires et photos sur nos réseaux.",
  },
  footer: { by: 'Site réalisé par' },
}
