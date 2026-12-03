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
  nav: { club: 'Le club', schedule: 'Créneaux', join: 'Adhésion', photos: 'Photos', faq: 'Questions', contact: 'Contact' },
  hero: {
    // Part of the H1 (real text next to the banner image, for search engines)
    heading: 'Club de badminton loisir à Civray et Savigné, Vienne (86)',
    tagline: 'Dès 16 ans, tous niveaux, pour le plaisir de jouer. Première séance gratuite !',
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
    text: "Une cotisation pour toute l'année, et c'est tout. Votre première séance est gratuite : passez nous voir, on vous explique tout sur place.",
    points: ['Première séance d\'essai gratuite', 'Tous niveaux, débutants bienvenus', "Badminton loisir, quelques compétitions dans l'année", 'Deux soirs de jeu par semaine', 'Volants fournis, raquettes en prêt pour essayer', 'À partir de 16 ans'],
  },
  // Deliberately in English
  english: {
    title: 'English speakers welcome',
    text: "Whether your French is fluent or still a work in progress, you'll find a friendly game here. Your first session is free, so just turn up and say hello. Shuttlecocks are provided. It's best to bring your own racket, but we can lend you one to try. The club is open to anyone aged 16 and over.",
  },
  photos: {
    title: 'À la salle',
    alts: [
      'Joueurs en double au Gymnase Jean-Jaurès de Civray, soirée de badminton loisir',
      'Plusieurs terrains de badminton en jeu au gymnase de Civray',
      'Partie de badminton entre membres du club au gymnase de Civray',
    ],
  },
  faq: {
    title: 'Questions fréquentes',
    items: [
      {
        q: "Combien coûte l'adhésion au club ?",
        a: "40 € pour toute l'année, et la première séance d'essai est gratuite.",
      },
      {
        q: 'Faut-il avoir sa propre raquette ?',
        a: "C'est préférable, mais le club peut vous prêter une raquette pour essayer. Les volants sont fournis.",
      },
      {
        q: 'Les débutants sont-ils bienvenus ?',
        a: "Oui. C'est un club de badminton loisir ouvert à tous les niveaux, du débutant au joueur confirmé. Le club accepte les joueurs à partir de 16 ans.",
      },
      {
        q: 'Où et quand se passent les séances ?',
        a: 'Le lundi de 18h30 à 21h30 au Gymnase Jean-Jaurès à Civray, et le jeudi de 19h00 à 21h30 à la salle polyvalente de Savigné.',
      },
      {
        q: 'Y a-t-il des compétitions ?',
        a: "On joue avant tout pour le plaisir, avec quelques compétitions prévues au cours de l'année pour ceux qui le souhaitent.",
      },
    ],
  },
  contact: {
    title: 'Nous contacter',
    text: "Une question ? Écrivez-nous par email. Infos, changements d'horaires et photos sur nos réseaux.",
  },
  footer: { by: 'Site réalisé par' },
}
