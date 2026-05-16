/**
 * Script pour peupler Firestore avec les données initiales.
 *
 * Exécuter avec : npx tsx src/scripts/seedFirestore.ts
 */
import { initializeApp } from 'firebase/app';
import { getFirestore, collection, addDoc } from 'firebase/firestore';

const firebaseConfig = {
  apiKey: "AIzaSyD_Xz5ntf6ZnBdW12jNOMcj4hcX8ezOfx4",
  authDomain: "englishlab221.firebaseapp.com",
  projectId: "englishlab221",
  storageBucket: "englishlab221.firebasestorage.app",
  messagingSenderId: "574557064874",
  appId: "1:574557064874:web:f57af6ce86dcfa8c94cad3"
};

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

const reasons = [
  {
    icon: "Users",
    title: "Communauté de pratique",
    description: "À ENGLISH LAB., nous vous fournissons un cadre propice où vous faites partie d'une communauté composée de personnes qui ont les mêmes objectifs que vous et avec qui vous êtes encouragés à pratiquer votre Anglais de manière illimitée, résolvant le fameux problème commun de \"je n'ai personne avec qui parler\".",
    order: 0
  },
  {
    icon: "Wifi",
    title: "Apprentissage en ligne flexible",
    description: "Les cours se font uniquement en ligne sur Zoom et Telegram, vous permettant d'apprendre depuis le confort de chez vous ou au travail, résolvant le fameux problème de \"après le travail je suis fatigué/e ou n'ai pas le temps de me rendre dans un centre d'apprentissage d'Anglais en présentiel\".",
    order: 1
  },
  {
    icon: "Shield",
    title: "Confiance en soi",
    description: "Vous acquérez non seulement une compétence Cruciale qui est l'Anglais, mais également sur le plan développement personnel, vous développez de la \"Confiance en Soi\", car parler une nouvelle langue apporte une Confiance en Soi supplémentaire. Raison pour laquelle les accompagnements en groupes sont le socle de notre pédagogie, nous encourageons nos apprenants à n'envoyer que des vidéos ou notes vocales où ils parlent de tout et de rien, cela leur permet de sortir de leur zone de confort, parler en faisant des erreurs et petit à petit être de moins en moins embarrassé jusqu'à atteindre une confiance en soi en parlant l'Anglais.",
    order: 2
  },
  {
    icon: "Network",
    title: "Réseautage",
    description: "Vous bénéficiez également d'un environnement où vous pouvez réseauter avec vos camarades, car vous évoluez avec des entrepreneurs, des professionnels de différents corps de métiers et ainsi vous ressortez de là avec plus que l'Anglais. \"Votre réseau vous ouvrira des portes là où l'argent ne pourra pas\".",
    order: 3
  }
];

const testimonials = [
  {
    name: "Aminata D.",
    role: "Entrepreneure",
    country: "Sénégal",
    text: "Grâce à ENGLISH LAB., j'ai pu négocier mes premiers contrats en Anglais avec des partenaires internationaux. En 6 mois, je suis passée du niveau A1 au niveau A2 et je continue de progresser chaque jour dans la communauté.",
    rating: 5,
    order: 0
  },
  {
    name: "Jean-Claude M.",
    role: "Cadre en finance",
    country: "Gabon",
    text: "Je comprenais l'Anglais mais je n'arrivais pas à parler. La méthode de Yessi m'a permis de débloquer ma parole. Aujourd'hui, je fais mes présentations en Anglais devant mes supérieurs avec confiance.",
    rating: 5,
    order: 1
  },
  {
    name: "Fatou S.",
    role: "Étudiante en Master",
    country: "Côte d'Ivoire",
    text: "J'avais honte de parler Anglais par peur de faire des erreurs. La communauté ENGLISH LAB. m'a permis de dépasser cette peur. Les notes vocales quotidiennes et les corrections du coach font vraiment la différence.",
    rating: 5,
    order: 2
  },
  {
    name: "Patrick N.",
    role: "Ingénieur IT",
    country: "Cameroun",
    text: "En tant que professionnel de l'IT, l'Anglais est indispensable. Le programme de Yessi est flexible et adapté à mon emploi du temps chargé. Les séances Zoom en soirée sont parfaites après le travail.",
    rating: 4,
    order: 3
  }
];

const faqs = [
  {
    question: "Comment se passent vos accompagnements ?",
    answer: "Ils se font en ligne sur Zoom pour les sessions en direct et sur Télégram dans des groupes privés et sécurisés.",
    order: 0
  },
  {
    question: "Comment est évalué mon progrès dans ma communauté ?",
    answer: "Plus vous parlez dans votre communauté, plus vous serez corrigé par rapport à vos erreurs et plus vous vous améliorez rapidement.",
    order: 1
  },
  {
    question: "Quelle est la durée du programme ?",
    answer: "Nous avons 5 niveaux, chaque niveau correspond à 6 mois :\n\nA1 — Débutant\nA2 — Débutant Avancé\nB1 — Intermédiaire\nB2 — Intermédiaire avancé\nC1 — Avancé",
    order: 2
  },
  {
    question: "Quelles sont les horaires des séances ?",
    answer: "Essentiellement en soirée pendant les jours de la semaine (heure GMT/Sénégal).",
    order: 3
  },
  {
    question: "Comment Joindre le programme ?",
    answer: "Après avoir envoyé un message Whatsapp en indiquant votre intérêt, vous serez contacté par appel téléphonique afin d'évaluer votre niveau et vos motivations.",
    order: 4
  },
  {
    question: "Comment se fait le paiement ?",
    answer: "Si vous résidez au Sénégal vous pouvez effectuer votre paiement via Wave ou Orange Money. Si vous résidez à l'international vous pouvez effectuer votre paiement via PayPal.",
    order: 5
  },
  {
    question: "Combien de temps après mon intégration puis-je débuter ?",
    answer: "Un mois environ — en attente d'un nombre suffisant d'inscrits pour former le groupe.",
    order: 6
  },
  {
    question: "Combien y'a t-il de personnes dans les groupes ?",
    answer: "Entre 16 et 20 apprenants maximum.",
    order: 7
  },
  {
    question: "De quoi ai-je besoin pour les séances zoom ?",
    answer: "Un appareil (téléphone/ordinateur), un cahier, un stylo, une connexion fiable, plus la Motivation d'Apprendre et l'Humilité d'Écouter.",
    order: 8
  },
  {
    question: "Je veux juste apprendre le Business English ?",
    answer: "Si vous ne parlez pas l'Anglais général il est impossible de parler le Business English. L'anglais général est le fondement ; le Business English est une application spécialisée.",
    order: 9
  },
  {
    question: "Je veux maîtriser l'Anglais en 3 mois ?",
    answer: "Impossible ! Nous ne faisons pas de formule miracle.",
    order: 10
  },
  {
    question: "Quel Anglais enseignez-vous ?",
    answer: "Anglais Américain principalement.",
    order: 11
  },
  {
    question: "2h par semaine seront suffisants pour parler Anglais ?",
    answer: "Si par jour vous consacrez minimum 15minutes de pratique dans votre communauté, et êtes assidus, vous remarquerez des progrès dès les deux premiers mois.",
    order: 12
  },
  {
    question: "Délivrez-vous un certificat ?",
    answer: "On y travaille, bien que la priorité reste la compétence réelle.",
    order: 13
  },
  {
    question: "Que se passe-t-il si je rate une leçon ?",
    answer: "Les sessions Zoom sont enregistrées et envoyées le lendemain.",
    order: 14
  }
];

async function seed() {
  console.log("Début du seed Firestore...\n");

  console.log("→ Ajout des reasons...");
  for (const reason of reasons) {
    await addDoc(collection(db, "reasons"), reason);
  }
  console.log(`  ✓ ${reasons.length} reasons ajoutées`);

  console.log("→ Ajout des testimonials...");
  for (const testimonial of testimonials) {
    await addDoc(collection(db, "testimonials"), testimonial);
  }
  console.log(`  ✓ ${testimonials.length} testimonials ajoutés`);

  console.log("→ Ajout des faqs...");
  for (const faq of faqs) {
    await addDoc(collection(db, "faqs"), faq);
  }
  console.log(`  ✓ ${faqs.length} FAQs ajoutées`);

  console.log("\n✅ Seed terminé avec succès !");
  process.exit(0);
}

seed().catch((err) => {
  console.error("Erreur lors du seed:", err);
  process.exit(1);
});
