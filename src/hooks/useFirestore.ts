import { useState, useEffect } from 'react';
import { collection, getDocs, orderBy, query } from 'firebase/firestore';
import { db } from '../firebase';

export function useFirestore<T>(collectionName: string) {
  const [data, setData] = useState<T[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function fetchData() {
      try {
        // Try with orderBy first
        let snapshot;
        try {
          const q = query(collection(db, collectionName), orderBy('order'));
          snapshot = await getDocs(q);
        } catch {
          // Fallback without orderBy if index doesn't exist
          snapshot = await getDocs(collection(db, collectionName));
        }
        const docs = snapshot.docs.map(doc => ({
          id: doc.id,
          ...doc.data()
        })) as T[];
        setData(docs);
      } catch (err) {
        console.error(`Firestore error (${collectionName}):`, err);
        setError((err as Error).message);
      } finally {
        setLoading(false);
      }
    }

    fetchData();
  }, [collectionName]);

  return { data, loading, error };
}
