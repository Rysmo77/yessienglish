/**
 * Script pour mettre à jour les documents Firestore existants
 * (FAQ + raisons) sans créer de doublons.
 *
 * Exécuter avec : npx tsx src/scripts/updateFirestore.ts
 */
import { initializeApp } from 'firebase/app';
import {
  getFirestore,
  collection,
  getDocs,
  updateDoc,
  doc,
} from 'firebase/firestore';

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

/** FAQ : repérées par leur champ `question`, on remplace `answer`. */
const faqUpdates: Record<string, string> = {
  "Quelle est la durée du programme ?":
    "Nous avons 5 niveaux, chaque niveau correspond à 6 mois :\n\nA1 — Débutant\nA2 — Débutant Avancé\nB1 — Intermédiaire\nB2 — Intermédiaire avancé\nC1 — Avancé",
  "Combien y'a t-il de personnes dans les groupes ?":
    "Entre 16 et 20 apprenants maximum.",
  "Je veux maîtriser l'Anglais en 3 mois ?":
    "Impossible ! Nous ne faisons pas de formule miracle.",
  "Délivrez-vous un certificat ?":
    "On y travaille, bien que la priorité reste la compétence réelle.",
};

/** Raisons : repérées par leur champ `title`, on remplace `description`. */
const reasonUpdates: Record<string, string> = {
  "Communauté de pratique":
    "À ENGLISH LAB., nous vous fournissons un cadre propice où vous faites partie d'une communauté composée de personnes qui ont les mêmes objectifs que vous et avec qui vous êtes encouragés à pratiquer votre Anglais de manière illimitée, résolvant le fameux problème commun de \"je n'ai personne avec qui parler\".",
  "Confiance en soi":
    "Vous acquérez non seulement une compétence Cruciale qui est l'Anglais, mais également sur le plan développement personnel, vous développez de la \"Confiance en Soi\", car parler une nouvelle langue apporte une Confiance en Soi supplémentaire. Raison pour laquelle les accompagnements en groupes sont le socle de notre pédagogie, nous encourageons nos apprenants à n'envoyer que des vidéos ou notes vocales où ils parlent de tout et de rien, cela leur permet de sortir de leur zone de confort, parler en faisant des erreurs et petit à petit être de moins en moins embarrassé jusqu'à atteindre une confiance en soi en parlant l'Anglais.",
};

async function updateCollection(
  collectionName: string,
  matchField: string,
  targetField: string,
  updates: Record<string, string>
) {
  console.log(`→ Mise à jour de la collection "${collectionName}"...`);
  const snapshot = await getDocs(collection(db, collectionName));
  let updated = 0;
  const matched = new Set<string>();

  for (const d of snapshot.docs) {
    const key = d.data()[matchField] as string | undefined;
    if (key && key in updates) {
      await updateDoc(doc(db, collectionName, d.id), {
        [targetField]: updates[key],
      });
      matched.add(key);
      updated++;
      console.log(`  ✓ ${key}`);
    }
  }

  const missing = Object.keys(updates).filter((k) => !matched.has(k));
  if (missing.length) {
    console.warn(`  ⚠ Non trouvés dans "${collectionName}": ${missing.join(' | ')}`);
  }
  console.log(`  ${updated} document(s) mis à jour.\n`);
}

async function run() {
  console.log("Début de la mise à jour Firestore...\n");
  await updateCollection("faqs", "question", "answer", faqUpdates);
  await updateCollection("reasons", "title", "description", reasonUpdates);
  console.log("✅ Mise à jour terminée avec succès !");
  process.exit(0);
}

run().catch((err) => {
  console.error("Erreur lors de la mise à jour:", err);
  process.exit(1);
});
